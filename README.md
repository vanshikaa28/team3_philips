# SpendSense AI — Philips Business Deviation Analysis Platform

**SpendSense AI** is an intelligent data analytics platform built for the **Philips Hackathon**. It helps finance and marketing leaders see where advertising money actually went, separates justified spending from real waste, and offers simple turnaround strategies to boost revenue return.

---

## 1. The Big Idea in Simple Words

At Philips, around **€650 million** is spent every year on Advertising & Promotion across **18 products** and **21 countries**.

- **The Old Mistake**: Traditional accounting flags anyone who spent more than their budget as "overspending".
- **The Philips Fair Rule**: If you sold 20% more products, you earned the right to spend 20% more on marketing!
- **SpendSense AI**: Calculates your fair **Earned Spend Allowance**. Only spending that went beyond that earned allowance is flagged as **Real Overspend (Waste)**.

---

## 2. All Formulas Used in the Project (Complete Cheat Sheet)

### A. Core Budgeting & Spend Formulas

#### 1. Real Overspend (The Core Problem Statement Formula)
$$\text{Real Overspend} = \text{Actual Spend} - \left( \text{Budget Spend} \times \frac{\text{Actual Sales}}{\text{Budget Sales}} \right) = A - \left( B \times \frac{S_a}{S_b} \right)$$
- **Simple Meaning**: Did we spend more money than our sales increase justified? If yes, it is true waste.
- **Example**: 
  - Budget Spend = €100, Actual Spend = €130
  - Budget Sales = €500, Actual Sales = €650 (+30% sales growth)
  - Allowed Spend = €100 × (650 / 500) = €130
  - Real Overspend = €130 - €130 = **€0 (Zero waste, 100% justified!)**

#### 2. Allowed Spend (Earned Budget Allowance)
$$\text{Allowed Spend} = \text{Budget Spend} \times \left( \frac{\text{Actual Sales}}{\text{Budget Sales}} \right)$$
- **Simple Meaning**: The fair spend limit you earned based on the sales you delivered.
- **Example**: Target budget was €10,000. Sales grew by 15% (1.15x). Allowed spend = €10,000 × 1.15 = **€11,500**.

#### 3. Traditional Budget Variance (The Old Way)
$$\text{Traditional Variance} = \text{Actual Spend} - \text{Budget Spend}$$
- **Simple Meaning**: Simple difference between spend and original budget without looking at sales.
- **Example**: Spent €130 vs budget €100 = **+€30 variance**.

#### 4. Justified Spending (Earned Variance)
$$\text{Justified Spend} = \text{Allowed Spend} - \text{Budget Spend}$$
- **Simple Meaning**: The extra marketing spend that was completely earned by higher sales.
- **Example**: Allowed spend is €130, original budget was €100. Justified spend = **+€30**.

#### 5. Variance Decomposition Equation
$$\text{Traditional Variance} = \text{Real Overspend} + \text{Justified Spend}$$
- **Simple Meaning**: Proves that traditional variance is made of two parts: good extra spend (justified) and bad extra spend (real waste).

---

### B. Currency & Data Cleaning Formulas

#### 6. Treasury Currency Conversion (Division by Rate)
$$\text{EUR Amount} = \frac{\text{Local Amount}}{\text{Exchange Rate (\text{local\_currency\_per\_eur})}}$$
- **Simple Meaning**: Treasury tells us how many local units equal 1 Euro (e.g. 96.76 INR = 1 EUR). To get Euros, divide local money by this rate.
- **Example**: 96,763.30 Indian Rupees ÷ 96.7633 = **€1,000.00**.

#### 7. Accounting Sign Inversion
$$\text{Spend (Positive)} = -1 \times \text{Raw Ledger Debit}$$
- **Simple Meaning**: Accounting ledgers store costs as negative numbers (-€250). We multiply by -1 so management sees positive spending (+€250).

#### 8. Total Advertising Spend (Local + Central)
$$\text{Total A\&P Spend} = \text{Local A\&P Spend} + \text{Central A\&P Spend}$$
- **Simple Meaning**: Country-level ad campaigns + headquarters central brand allocations.

---

### C. Revenue Return & Performance Formulas

#### 9. Marketing Sales ROI (Return per Euro)
$$\text{Sales ROI} = \frac{\text{Sales Generated}}{\text{Marketing Spend}}$$
- **Simple Meaning**: How many Euros in sales did every €1.00 of advertising bring in?
- **Example**: €742,287 sales ÷ €105,327 spend = **€7.05 sales per €1 spent**.

#### 10. Net Revenue Impact (Absolute Euros)
$$\text{Revenue Impact (€)} = \text{Actual Sales} - \text{Budget Sales}$$
- **Simple Meaning**: The real Euros gained or lost compared to target, rather than just a percentage.
- **Example**: €46,129.91 actual - €47,975.48 target = **-€1,845.57 revenue loss**.

#### 11. Sales Growth Percentage
$$\text{Sales Growth \%} = \left( \frac{\text{Actual Sales} - \text{Budget Sales}}{\text{Budget Sales}} \right) \times 100\%$$

#### 12. Revenue Return Flag (Amount vs. Percentage)
- **Problem**: 8% growth on €1,000 is only €80 (tiny), but 20% growth on €10,000 is €2,000 (huge).
- **Rule**:
  - `FLAGGED: High Material Revenue Return`: Revenue delta $> €2,500$, growth $> 0\%$, ROI $\ge 15.0$.
  - `FLAGGED: Positive Revenue Return`: Positive revenue growth on material base.
  - `FLAGGED: Severe Revenue Drag / Leakage`: Negative revenue delta $< -€2,500$ or real overspend $> €200$.
  - `NEUTRAL - Low Base Volume`: Sales $< €5,000$ (percentage swings are just small noise).

---

### D. Statistical Anomaly & Outlier Formulas

#### 13. Median Absolute Deviation (MAD)
$$\text{MAD} = \text{Median}\left( | x_i - \text{Median}(X) | \right)$$
- **Simple Meaning**: The typical spread of deviations. Unlike standard deviation, it is immune to massive one-off spikes.

#### 14. Robust Z-Score (Anomaly Severity)
$$\text{Robust Z} = 0.6745 \times \frac{\text{Real Overspend} - \text{Median}}{\text{MAD}}$$
- **Simple Meaning**: Scores how abnormal an overspend is compared to market peers. If $Z > 2.0$, it is a severe anomaly.

#### 15. Multi-Month Persistence Score
$$\text{Persistence} = \text{Count of months where Real Overspend} > 0 \quad (N / 12 \text{ months})$$
- **Simple Meaning**: Did the product overspend all year long (chronic problem) or just once during holidays (seasonal noise)?

---

## 3. Product Analysis: Worst Revenue Return & Turnaround Ideas

### The Underperformers
1. **Replacement Brush Heads**:
   - **Spend**: €105,327.31 | **Sales**: €742,287.37
   - **Sales ROI**: **7.05** (lowest brand category)
   - **Sales Growth**: **-0.79%** (revenue dropped)
   - **Real Overspend**: **+€1,454.59** (worst recurring waste across China, US, Hungary)
2. **Product 618**:
   - **Sales ROI**: **6.61** (portfolio-wide lowest return), growth **-0.55%**.
3. **Beard Trimmer**:
   - **Sales Growth**: **-1.45%**, Sales ROI: **6.73**.

### Turnaround Ideas to Make it a Best Product (Dialogue Box)
1. **Auto-Replenishment Subscriptions (Sonicare App)**:
   - Move from one-off store sales to an automated 3-month replacement brush subscription. Stabilizes recurring revenue without continuous ad spend.
2. **Hardware Point-of-Sale Bundling**:
   - Pack 4x replacement heads directly with Sonicare handles at checkout instead of running separate standalone ads.
3. **Smart In-App Bristle Reminders**:
   - Send push notifications when smart bristles wear out, cutting expensive retargeting ads by 60%.
4. **Value-Pack Upselling (8x Packs)**:
   - Promote 8-pack bundles to increase basket size and double revenue return per marketing euro.

---

## 4. How to Run the Solution

### 1. Run Data Pipeline & Exports
```bash
python run_pipeline.py
```
- Creates `transformed_data.xlsx` (all sales values rounded to 2 decimal places with Revenue Return Flags).
- Generates `dashboard_data.json` and syncs with the frontend.

### 2. Launch Interactive React Dashboard
```bash
cd frontend
npm run dev
```
Open `http://localhost:3000` to interact with:
- **Overview**: Simple KPI cards, 12-month trajectory, Central vs Local spend.
- **📐 All Formulas Button**: Interactive Cheat Sheet showing every single formula with plain English explanations and examples.
- **💡 Turnaround Worst Products Button**: Opens the interactive dialogue box with concrete ideas to turn underperformers into top products.
- **Market Rankings**: 3 Best and 3 Worst in all 6 markets.
- **Savings Simulator**: Interactive sliders to model budget cuts and projected revenue savings.
