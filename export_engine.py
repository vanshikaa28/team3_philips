"""
SpendSense AI - Export Engine (Updated with Rounding to 2 Decimals & Revenue Return Flag)
Exports:
1. `transformed_data.xlsx`: Formatted Excel workbook with all sales and financial values rounded to 2 decimal places, including Revenue Return Flag.
2. `dashboard_data.json`: Comprehensive data payload for the React executive dashboard with Turnaround Playbook for worst products.
"""

import pandas as pd
import numpy as np
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import json
import os
from etl import run_etl
from analytics import run_analytics

def export_all():
    print("[Export Engine] Running ETL and Analytics pipelines...")
    df_clean, df_monthly, dq_report, df_prod, df_curr, df_mkt = run_etl()
    df_annual, market_rankings, df_rankings, portfolio_summary, worst_products_playbook = run_analytics(df_monthly)
    
    # -------------------------------------------------------------
    # 1. EXPORT TRANSFORMED_DATA.XLSX (Strictly Rounding to 2 Decimal Places)
    # -------------------------------------------------------------
    excel_path = "transformed_data.xlsx"
    print(f"[Export Engine] Generating formatted Excel workbook: {excel_path}...")
    
    # Ensure all float columns in df_clean and df_monthly are rounded to 2 decimals
    for df in [df_clean, df_monthly, df_annual, df_rankings]:
        for col in df.select_dtypes(include=['float', 'float64']).columns:
            df[col] = df[col].round(2)
            
    # Calculate revenue impact on df_monthly
    df_monthly['revenue_impact_eur'] = (df_monthly['sales_actual'] - df_monthly['sales_budget']).round(2)
    
    with pd.ExcelWriter(excel_path, engine='openpyxl') as writer:
        # Sheet 1: Data Quality Report
        dq_df = pd.DataFrame([
            {"Metric": "Raw Transaction Rows Ingested", "Value": dq_report["raw_rows"], "Status": "Complete"},
            {"Metric": "Clean Transaction Rows Preserved", "Value": dq_report["clean_rows"], "Status": "Verified"},
            {"Metric": "Duplicate Records Removed", "Value": dq_report["duplicate_rows_removed"], "Status": "Resolved (28 pairs)"},
            {"Metric": "Missing Actuals Audited", "Value": dq_report["missing_actuals"], "Status": "Audited"},
            {"Metric": "Missing Budgets Audited", "Value": dq_report["missing_budgets"], "Status": "Audited"},
            {"Metric": "Rule 1 Business Market Reclassifications", "Value": dq_report["business_indicator_overrides"], "Status": "Rule Applied"},
            {"Metric": "Product Catalog Mappings", "Value": len(df_prod), "Status": "Joined"},
            {"Metric": "Currencies Converted to EUR", "Value": dq_report["currencies_converted"], "Status": "Treasury Rate Division (/)"},
            {"Metric": "Sales Values Formatting", "Value": "Rounded to 2 Decimal Places", "Status": "Applied (2 decimals)"},
            {"Metric": "Revenue Return Flagging", "Value": "Evaluated based on % and absolute amount", "Status": "Active"},
            {"Metric": "Monthly Analytical Records", "Value": len(df_monthly), "Status": "Aggregated"},
        ])
        dq_df.to_excel(writer, sheet_name="Data_Quality_Report", index=False)
        
        # Sheet 2: Market Rankings (3 Best and 3 Worst in Every Market)
        rankings_export = df_rankings[[
            'assigned_market', 'rank_type', 'product_unit_name', 'country_name',
            'sales_actual', 'sales_budget', 'revenue_impact_eur', 'annual_sales_growth_pct',
            'revenue_return_flag', 'total_ap_actual', 'total_ap_budget',
            'allowed_spend', 'real_overspend', 'traditional_variance', 'justified_spend',
            'sales_roi_actual', 'annual_robust_z', 'overspend_months_count',
            'root_cause', 'action', 'commentary'
        ]].copy()
        rankings_export.to_excel(writer, sheet_name="Rankings_3Best_3Worst", index=False)
        
        # Sheet 3: Annual Product-Country Summary (with Revenue Return Flag & 2-decimal sales)
        annual_export = df_annual[[
            'assigned_market', 'country_name', 'country_code', 'product_unit_code', 'product_unit_name',
            'sales_actual', 'sales_budget', 'revenue_impact_eur', 'annual_sales_growth_pct',
            'revenue_return_flag', 'total_ap_actual', 'total_ap_budget',
            'allowed_spend', 'real_overspend', 'traditional_variance', 'justified_spend',
            'sales_roi_actual', 'central_spend_share_pct',
            'overspend_months_count', 'annual_robust_z', 'anomaly_status'
        ]].copy()
        annual_export.to_excel(writer, sheet_name="Annual_Summary", index=False)
        
        # Sheet 4: Monthly Analytics Table (with 2-decimal rounded sales)
        monthly_export = df_monthly[[
            'assigned_market', 'country_name', 'country_code', 'product_unit_code', 'product_unit_name', 'month',
            'sales_actual', 'sales_budget', 'revenue_impact_eur', 'sales_growth_pct',
            'ap_local_actual', 'ap_central_actual', 'total_ap_actual', 'total_ap_budget',
            'allowed_spend', 'real_overspend', 'traditional_variance', 'justified_spend', 'sales_roi_actual'
        ]].copy()
        monthly_export.to_excel(writer, sheet_name="Monthly_Analytics", index=False)
        
        # Sheet 5: Clean Transactions Sample (first 5000 rows with rounded financial amounts)
        clean_sample = df_clean.head(5000).copy()
        clean_sample.to_excel(writer, sheet_name="Clean_Transactions_Sample", index=False)
        
    # Apply Openpyxl Styling
    wb = openpyxl.load_workbook(excel_path)
    header_fill = PatternFill(start_color="0A4F8A", end_color="0A4F8A", fill_type="solid")
    header_font = Font(name="Segoe UI", size=11, bold=True, color="FFFFFF")
    
    for sheetname in wb.sheetnames:
        ws = wb[sheetname]
        ws.views.sheetView[0].showGridLines = True
        for col in range(1, ws.max_column + 1):
            cell = ws.cell(row=1, column=col)
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            col_letter = get_column_letter(col)
            ws.column_dimensions[col_letter].width = 24
            
    wb.save(excel_path)
    print(f"[Export Engine] Transformed Excel workbook saved successfully: {excel_path}")
    
    # -------------------------------------------------------------
    # 2. EXPORT DASHBOARD_DATA.JSON
    # -------------------------------------------------------------
    json_path = "dashboard_data.json"
    print(f"[Export Engine] Generating executive JSON data: {json_path}...")
    
    monthly_trends = []
    for m in range(1, 13):
        m_slice = df_monthly[df_monthly['month'] == m]
        monthly_trends.append({
            "month": m,
            "month_name": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m-1],
            "total_ap_actual": round(float(m_slice['total_ap_actual'].sum()), 2),
            "total_ap_budget": round(float(m_slice['total_ap_budget'].sum()), 2),
            "sales_actual": round(float(m_slice['sales_actual'].sum()), 2),
            "sales_budget": round(float(m_slice['sales_budget'].sum()), 2),
            "allowed_spend": round(float(m_slice['allowed_spend'].sum()), 2),
            "real_overspend": round(float(m_slice['real_overspend'].sum()), 2),
            "traditional_variance": round(float(m_slice['traditional_variance'].sum()), 2),
            "justified_spend": round(float(m_slice['justified_spend'].sum()), 2),
            "local_ap_actual": round(float(m_slice['ap_local_actual'].sum()), 2),
            "central_ap_actual": round(float(m_slice['ap_central_actual'].sum()), 2)
        })
        
    market_summary_list = []
    for mkt, data in market_rankings.items():
        s = data["market_summary"]
        market_summary_list.append({
            "market": mkt,
            "total_pairs": s["total_pairs"],
            "total_ap_actual": s["total_ap_actual"],
            "total_ap_budget": s["total_ap_budget"],
            "actual_sales": s["actual_sales"],
            "budget_sales": s["budget_sales"],
            "real_overspend": s["total_real_overspend"],
            "justified_spend": s["total_justified_spend"],
            "traditional_variance": s["total_traditional_variance"],
            "high_priority_count": s["high_priority_count"],
            "investigate_count": s["investigate_count"]
        })
        
    all_pairs = []
    for _, r in df_annual.iterrows():
        all_pairs.append({
            "id": f"{r['assigned_market']}_{r['country_code']}_{r['product_unit_code']}",
            "market": r['assigned_market'],
            "country_name": r['country_name'],
            "country_code": r['country_code'],
            "product_unit_code": r['product_unit_code'],
            "product_unit_name": r['product_unit_name'],
            "sales_actual": round(float(r['sales_actual']), 2),
            "sales_budget": round(float(r['sales_budget']), 2),
            "revenue_impact_eur": round(float(r['revenue_impact_eur']), 2),
            "sales_growth_pct": round(float(r['annual_sales_growth_pct']), 2),
            "revenue_return_flag": r['revenue_return_flag'],
            "total_ap_actual": round(float(r['total_ap_actual']), 2),
            "total_ap_budget": round(float(r['total_ap_budget']), 2),
            "allowed_spend": round(float(r['allowed_spend']), 2),
            "real_overspend": round(float(r['real_overspend']), 2),
            "traditional_variance": round(float(r['traditional_variance']), 2),
            "justified_spend": round(float(r['justified_spend']), 2),
            "spend_growth_pct": round(float(r['annual_spend_growth_pct']), 2),
            "sales_roi_actual": round(float(r['sales_roi_actual']), 2),
            "sales_roi_budget": round(float(r['sales_roi_budget']), 2),
            "central_spend_share_pct": round(float(r['central_spend_share_pct']), 2),
            "local_spend_share_pct": round(float(r['local_spend_share_pct']), 2),
            "overspend_months_count": int(r['overspend_months_count']),
            "annual_robust_z": round(float(r['annual_robust_z']), 2),
            "anomaly_status": r['anomaly_status']
        })
        
    payload = {
        "metadata": {
            "title": "SpendSense AI - Philips A&P Deviation & Commentary Platform",
            "company": "Philips",
            "scope": "€650M Annual A&P Spend | 18 Products | 21 Countries | 6 Markets",
            "version": "2.1.0",
            "currency": "EUR"
        },
        "data_quality": dq_report,
        "portfolio": portfolio_summary,
        "monthly_trends": monthly_trends,
        "market_summary": market_summary_list,
        "market_rankings": market_rankings,
        "all_product_country_pairs": all_pairs,
        "worst_products_playbook": worst_products_playbook
    }
    
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    print(f"[Export Engine] JSON export completed: {json_path}")
    return excel_path, json_path

if __name__ == "__main__":
    export_all()
