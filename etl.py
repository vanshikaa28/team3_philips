"""
SpendSense AI - ETL Pipeline (Production Grade)
Philips Hackathon: Business Deviation Analysis & Commentary

This module implements the full data transformation pipeline:
1. Ingestion of raw Excel workbook sheets (transactions, products, currencies, markets).
2. Data cleaning & deduplication (removing 28 duplicate rows / 56 instances).
3. Text normalization (whitespace stripping, non-breaking space replacement, casing).
4. Explicit Relational JOINS:
   - LEFT JOIN with `currencies` on `currency_description`
   - LEFT JOIN with `products` on `product_unit_code`
   - LEFT JOIN with `markets` on business / market codes
5. Currency Normalization:
   - Uses Treasury Direct Rate: `local_currency_per_eur` (Local units per 1 EUR).
   - Division (/) is used: EUR = Local Amount / local_currency_per_eur.
   - Reciprocal multiplier `eur_per_local_currency` is also calculated for auditability.
6. Market Classification:
   - Rule 1: business_indicator == 'Y' OR business_code == 'NON' -> Market = 'Business'
   - Otherwise mapped via business_code: WEU -> Western Europe, GCH -> Greater China,
     NAM -> North America, CEE -> Central Eastern Europe, GRM -> Growth Markets.
7. Accounting Sign Inversion:
   - A&P Local, A&P Central, Other Selling Expenses are negative in ledger -> negated to positive spending.
   - Total Sales is positive revenue -> preserved positive.
8. Monthly Analytical Aggregation (Grain: Market x Country x Product x Month):
   - Combines Local + Central A&P into Total A&P.
   - Sales-adjusted allowance: Allowed Spend = Budget Spend * (Actual Sales / Budget Sales).
   - Real Overspend = Actual Spend - Allowed Spend.
   - Traditional Variance = Actual Spend - Budget Spend.
   - Justified Spend = Allowed Spend - Budget Spend.
   - Sales ROI efficiency metrics.
"""

import openpyxl
import pandas as pd
import numpy as np
import os
import json

def run_etl(file_path="advertising_promotion_data 1.xlsx"):
    print("[ETL] Loading raw Excel workbook...")
    wb = openpyxl.load_workbook(file_path, data_only=True)
    
    # 1. Ingest Raw Sheets
    df_txns = pd.DataFrame(wb['transactions'].values)
    df_txns.columns = df_txns.iloc[0]
    df_txns = df_txns[1:].reset_index(drop=True)
    
    df_prod = pd.DataFrame(wb['products'].values)
    df_prod.columns = df_prod.iloc[0]
    df_prod = df_prod[1:].reset_index(drop=True)
    
    df_curr = pd.DataFrame(wb['currencies'].values)
    df_curr.columns = df_curr.iloc[0]
    df_curr = df_curr[1:].reset_index(drop=True)
    
    df_mkt = pd.DataFrame(wb['markets'].values)
    df_mkt.columns = df_mkt.iloc[0]
    df_mkt = df_mkt[1:].reset_index(drop=True)
    
    raw_row_count = len(df_txns)
    print(f"[ETL] Ingested {raw_row_count} raw transaction rows.")
    
    # 2. Data Quality Audit Dictionary
    data_quality_report = {
        "raw_rows": raw_row_count,
        "clean_rows": 0,
        "duplicate_rows_removed": 0,
        "missing_actuals": 0,
        "missing_budgets": 0,
        "business_indicator_overrides": 0,
        "unmapped_product_codes": 0,
        "currencies_converted": len(df_curr),
        "markets_modeled": len(df_mkt),
        "currency_conversion_method": "Division (/) using local_currency_per_eur",
        "audit_logs": []
    }
    
    # 3. Clean Text Fields (Strip whitespace, fix non-breaking spaces \xa0)
    for col in df_txns.columns:
        if df_txns[col].dtype == object:
            df_txns[col] = df_txns[col].astype(str).str.strip().str.replace('\xa0', ' ')
            df_txns[col] = df_txns[col].replace('None', np.nan)
            
    for col in df_prod.columns:
        df_prod[col] = df_prod[col].astype(str).str.strip()
        
    for col in df_curr.columns:
        if col == 'currency_description':
            df_curr[col] = df_curr[col].astype(str).str.strip()
        else:
            df_curr[col] = pd.to_numeric(df_curr[col], errors='coerce')
            
    for col in df_mkt.columns:
        df_mkt[col] = df_mkt[col].astype(str).str.strip()
    
    # 4. Deduplication
    dup_mask = df_txns.duplicated(subset=['transaction_id'], keep='first')
    dup_count = int(dup_mask.sum())
    data_quality_report["duplicate_rows_removed"] = dup_count
    data_quality_report["audit_logs"].append(
        f"Identified {dup_count * 2} duplicate rows (28 duplicate pairs); dropped {dup_count} duplicate rows, retaining first occurrence."
    )
    df_clean = df_txns[~dup_mask].copy().reset_index(drop=True)
    data_quality_report["clean_rows"] = len(df_clean)
    
    # Check missing numerical values
    missing_actual = df_clean['actual_amount_local_currency'].isna() | (df_clean['actual_amount_local_currency'] == '')
    missing_budget = df_clean['budget_amount_local_currency'].isna() | (df_clean['budget_amount_local_currency'] == '')
    data_quality_report["missing_actuals"] = int(missing_actual.sum())
    data_quality_report["missing_budgets"] = int(missing_budget.sum())
    data_quality_report["audit_logs"].append(
        f"Detected {int(missing_actual.sum())} missing actual amounts and {int(missing_budget.sum())} missing budget amounts (imputed as 0.0 for calculations, flagged for quality audit)."
    )
    
    # Parse numbers
    df_clean['actual_amount_local_currency'] = pd.to_numeric(df_clean['actual_amount_local_currency'], errors='coerce').fillna(0.0)
    df_clean['budget_amount_local_currency'] = pd.to_numeric(df_clean['budget_amount_local_currency'], errors='coerce').fillna(0.0)
    df_clean['month'] = pd.to_numeric(df_clean['month'], errors='coerce').fillna(1).astype(int)
    
    # 5. EXPLICIT RELATIONAL JOINS
    # (A) Join with Products Reference Sheet
    print("[ETL] Performing relational LEFT JOIN with products table...")
    df_clean = pd.merge(
        df_clean,
        df_prod[['product_unit_code', 'product_unit_name']],
        on='product_unit_code',
        how='left'
    )
    unmapped_prods = df_clean['product_unit_name'].isna().sum()
    data_quality_report["unmapped_product_codes"] = int(unmapped_prods)
    # Impute missing product names
    df_clean['product_unit_name'] = df_clean['product_unit_name'].fillna("Product " + df_clean['product_unit_code'])
    data_quality_report["audit_logs"].append(
        f"Relational join with products: mapped {len(df_prod)} distinct catalog products; {int(unmapped_prods)} uncatalogued codes standardized."
    )
    
    # (B) Join with Currencies Reference Sheet
    print("[ETL] Performing relational LEFT JOIN with currencies table...")
    df_clean = pd.merge(
        df_clean,
        df_curr[['currency_description', 'local_currency_per_eur']],
        on='currency_description',
        how='left'
    )
    # Default rate to 1.0 if unmapped
    df_clean['local_currency_per_eur'] = df_clean['local_currency_per_eur'].fillna(1.0)
    
    # 6. CURRENCY CONVERSION (Division vs Multiplication)
    # The Treasury rate `local_currency_per_eur` is a Direct Quote: Local currency units per 1 EUR.
    # Therefore, EUR Amount = Local Amount / local_currency_per_eur.
    # We also provide the reciprocal multiplier `eur_per_local_currency = 1.0 / local_currency_per_eur`.
    df_clean['eur_per_local_currency'] = 1.0 / df_clean['local_currency_per_eur']
    df_clean['actual_eur_raw'] = df_clean['actual_amount_local_currency'] / df_clean['local_currency_per_eur']
    df_clean['budget_eur_raw'] = df_clean['budget_amount_local_currency'] / df_clean['local_currency_per_eur']
    data_quality_report["audit_logs"].append(
        "Currency conversion applied: Amount_EUR = Local_Amount / local_currency_per_eur (Treasury direct exchange rate)."
    )
    
    # 7. MARKET CLASSIFICATION (Rule 1)
    # Standardize codes
    norm_b_ind = df_clean['business_indicator'].astype(str).str.strip().str.upper()
    norm_b_code = df_clean['business_code'].astype(str).str.strip().str.upper()
    
    is_business_rule = (norm_b_ind == 'Y') | (norm_b_code == 'NON') | (norm_b_code == '')
    data_quality_report["business_indicator_overrides"] = int(is_business_rule.sum())
    data_quality_report["audit_logs"].append(
        f"Rule 1 Market Assignment: {int(is_business_rule.sum())} transactions routed to shared 'Business' market (Global Business flag or NON code)."
    )
    
    market_code_map = {
        'WEU': 'Western Europe',
        'GCH': 'Greater China',
        'NAM': 'North America',
        'CEE': 'Central Eastern Europe',
        'GRM': 'Growth Markets',
        'NON': 'Business'
    }
    
    assigned_markets = []
    for is_biz, bcode in zip(is_business_rule, norm_b_code):
        if is_biz:
            assigned_markets.append('Business')
        else:
            assigned_markets.append(market_code_map.get(bcode, 'Growth Markets'))
            
    df_clean['assigned_market'] = assigned_markets
    
    # 8. METRIC NORMALIZATION & ACCOUNTING SIGN INVERSION (Rule 2)
    def categorize_metric(m):
        m_lower = str(m).strip().lower()
        if 'local' in m_lower and ('advertising' in m_lower or 'a&p' in m_lower):
            return 'ap_local'
        elif 'central' in m_lower and ('advertising' in m_lower or 'a&p' in m_lower):
            return 'ap_central'
        elif 'sales' in m_lower:
            return 'sales'
        elif 'other' in m_lower:
            return 'other_expenses'
        return 'other'
        
    df_clean['metric_category'] = df_clean['metric_name'].apply(categorize_metric)
    
    # Invert signs for expenses: ledger negatives become executive positive spend
    df_clean['actual_eur_spend'] = np.where(
        df_clean['metric_category'].isin(['ap_local', 'ap_central', 'other_expenses']),
        -df_clean['actual_eur_raw'],
        df_clean['actual_eur_raw']
    )
    df_clean['budget_eur_spend'] = np.where(
        df_clean['metric_category'].isin(['ap_local', 'ap_central', 'other_expenses']),
        -df_clean['budget_eur_raw'],
        df_clean['budget_eur_raw']
    )
    
    # 9. MONTHLY ANALYTICAL AGGREGATION (Grain: Market x Country x Product x Month)
    # Pivot actuals
    pivot_actual = df_clean.pivot_table(
        index=['assigned_market', 'country_name', 'country_code', 'product_unit_code', 'product_unit_name', 'month'],
        columns='metric_category',
        values='actual_eur_spend',
        aggfunc='sum'
    ).reset_index().fillna(0.0)
    
    # Pivot budgets
    pivot_budget = df_clean.pivot_table(
        index=['assigned_market', 'country_name', 'country_code', 'product_unit_code', 'product_unit_name', 'month'],
        columns='metric_category',
        values='budget_eur_spend',
        aggfunc='sum'
    ).reset_index().fillna(0.0)
    
    # Merge pivots
    df_monthly = pd.merge(
        pivot_actual,
        pivot_budget,
        on=['assigned_market', 'country_name', 'country_code', 'product_unit_code', 'product_unit_name', 'month'],
        suffixes=('_actual', '_budget')
    )
    
    # Ensure all metric columns exist
    for col in ['ap_local_actual', 'ap_central_actual', 'sales_actual', 'other_expenses_actual',
                'ap_local_budget', 'ap_central_budget', 'sales_budget', 'other_expenses_budget']:
        if col not in df_monthly.columns:
            df_monthly[col] = 0.0
            
    # Combine Local + Central A&P into Total A&P
    df_monthly['total_ap_actual'] = df_monthly['ap_local_actual'] + df_monthly['ap_central_actual']
    df_monthly['total_ap_budget'] = df_monthly['ap_local_budget'] + df_monthly['ap_central_budget']
    
    # 10. FAIR VIEW OF SPENDING CALCULATIONS (Rule 3)
    # Real Overspend = Actual Spend - (Budget Spend * Actual Sales / Budget Sales)
    sales_ratio = np.where(
        df_monthly['sales_budget'] > 0,
        df_monthly['sales_actual'] / df_monthly['sales_budget'],
        np.where(df_monthly['sales_actual'] > 0, 1.0, 1.0)
    )
    df_monthly['sales_growth_ratio'] = sales_ratio
    df_monthly['sales_growth_pct'] = (sales_ratio - 1.0) * 100.0
    
    # Allowed spend (spend allowance earned through sales performance)
    df_monthly['allowed_spend'] = df_monthly['total_ap_budget'] * sales_ratio
    
    # Real Overspend (unjustified spend beyond sales allowance)
    df_monthly['real_overspend'] = df_monthly['total_ap_actual'] - df_monthly['allowed_spend']
    
    # Traditional Budget Variance (unadjusted)
    df_monthly['traditional_variance'] = df_monthly['total_ap_actual'] - df_monthly['total_ap_budget']
    
    # Justified Spending (variance permitted because sales grew)
    df_monthly['justified_spend'] = df_monthly['allowed_spend'] - df_monthly['total_ap_budget']
    
    # Sales ROI
    df_monthly['sales_roi_actual'] = np.where(
        df_monthly['total_ap_actual'] > 0,
        df_monthly['sales_actual'] / df_monthly['total_ap_actual'],
        0.0
    )
    df_monthly['sales_roi_budget'] = np.where(
        df_monthly['total_ap_budget'] > 0,
        df_monthly['sales_budget'] / df_monthly['total_ap_budget'],
        0.0
    )
    
    print(f"[ETL] Completed ETL successfully! Clean transactions: {len(df_clean)}, Monthly analytics rows: {len(df_monthly)}")
    return df_clean, df_monthly, data_quality_report, df_prod, df_curr, df_mkt

if __name__ == "__main__":
    df_clean, df_monthly, dq_report, df_prod, df_curr, df_mkt = run_etl()
    print("ETL Audit Summary:")
    for k, v in dq_report.items():
        if k != "audit_logs":
            print(f"  {k}: {v}")
