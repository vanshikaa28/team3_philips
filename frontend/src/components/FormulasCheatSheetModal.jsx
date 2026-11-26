import React from 'react';
import { X, Calculator, HelpCircle, CheckCircle, Scale, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';

export default function FormulasCheatSheetModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const formulaGroups = [
    {
      category: "1. Core Philips Budgeting Formulas",
      formulas: [
        {
          name: "Real Overspend (The Main Formula)",
          math: "Real Overspend = Actual Spend - (Budget Spend × Actual Sales ÷ Budget Sales)",
          symbolic: "Real Overspend = A - (B × S_a / S_b)",
          plainEnglish: "Did we spend more than our sales increase justified? If yes, this is true waste. If sales grew by 20%, we were allowed to spend 20% more.",
          example: "Budget spend = €100, Actual spend = €130. Budget sales = €500, Actual sales = €650 (+30% sales). Allowed spend = €100 × 1.3 = €130. Real Overspend = €130 - €130 = €0 (Zero waste, totally justified!)."
        },
        {
          name: "Allowed Spend (Earned Budget Allowance)",
          math: "Allowed Spend = Budget Spend × (Actual Sales ÷ Budget Sales)",
          symbolic: "Allowed Spend = B × (S_a / S_b)",
          plainEnglish: "The fair budget allowance earned by the sales team. If you sell more, your earned budget goes up.",
          example: "Planned budget was €10,000. Sales came in at 1.15x target (+15%). Allowed spend = €10,000 × 1.15 = €11,500."
        },
        {
          name: "Traditional Budget Variance (The Old Way)",
          math: "Traditional Variance = Actual Spend - Budget Spend",
          symbolic: "Variance = A - B",
          plainEnglish: "The simple old-fashioned difference between what was spent and original budget. It misleads management because it ignores whether sales grew.",
          example: "Spent €130, budget was €100. Variance = +€30 over budget (doesn't tell you if it brought in sales)."
        },
        {
          name: "Justified Spending (Earned Variance)",
          math: "Justified Spend = Allowed Spend - Budget Spend",
          symbolic: "Justified = B × ((S_a / S_b) - 1)",
          plainEnglish: "The extra spending that is 100% fine because sales increased.",
          example: "Allowed spend is €130, original budget was €100. Justified spend = +€30."
        },
        {
          name: "The Philips Variance Decomposition",
          math: "Traditional Variance = Real Overspend + Justified Spend",
          symbolic: "(A - B) = (A - Allowed) + (Allowed - B)",
          plainEnglish: "Proves to leadership that traditional budget variance is made of two parts: good extra spend (justified) and bad extra spend (real overspend).",
          example: "If variance is +€30: €25 was justified by extra sales, and €5 was real overspend."
        }
      ]
    },
    {
      category: "2. Currency & Data Normalization Formulas",
      formulas: [
        {
          name: "Treasury Currency Conversion",
          math: "EUR Amount = Local Currency Amount ÷ local_currency_per_eur",
          symbolic: "EUR = Local / Rate",
          plainEnglish: "Treasury rates tell us how many local units equal 1 Euro. Because it's a direct rate, we divide local money by the rate.",
          example: "Spent 96,763.30 Indian Rupees. Rate is 96.7633 INR per 1 EUR. EUR = 96,763.30 ÷ 96.7633 = €1,000.00."
        },
        {
          name: "Accounting Sign Inversion",
          math: "Spend (Positive) = -1 × Ledger Amount (Negative)",
          symbolic: "Spend = -Raw_Debit",
          plainEnglish: "Accounting ledgers write costs as negative numbers (-€250). We multiply by -1 so management sees positive spending (+€250).",
          example: "Raw entry -500.00 becomes +500.00 in marketing spend."
        },
        {
          name: "Total Marketing Spend (Local + Central)",
          math: "Total Spend = Local Spend + Central Spend",
          symbolic: "Total A&P = A_local + A_central",
          plainEnglish: "Combines country-level local ads and headquarters central brand allocations.",
          example: "Local campaign €4,000 + Central brand allocation €6,000 = Total spend €10,000."
        }
      ]
    },
    {
      category: "3. Sales Performance & Return (ROI) Formulas",
      formulas: [
        {
          name: "Marketing Sales ROI (Return per Euro)",
          math: "Sales ROI = Actual Sales ÷ Actual Spend",
          symbolic: "ROI = S_a / A",
          plainEnglish: "How many Euros in sales did each €1.00 of advertising bring in?",
          example: "Generated €80,000 sales on €10,000 marketing spend. Sales ROI = 80,000 ÷ 10,000 = €8.00 per €1 spent."
        },
        {
          name: "Net Revenue Impact (Absolute Euros)",
          math: "Revenue Impact (€) = Actual Sales - Budget Sales",
          symbolic: "ΔSales = S_a - S_b",
          plainEnglish: "The real Euros gained or lost compared to target, not just a percentage.",
          example: "Delivered €46,129.91 vs budget €47,975.48 = -€1,845.57 revenue loss."
        },
        {
          name: "Sales Growth Percentage",
          math: "Sales Growth % = ((Actual Sales - Budget Sales) ÷ Budget Sales) × 100%",
          symbolic: "Growth % = ((S_a - S_b) / S_b) × 100",
          plainEnglish: "The percentage change in sales relative to target.",
          example: "(€120,000 - €100,000) ÷ €100,000 × 100% = +20.00% growth."
        }
      ]
    },
    {
      category: "4. Statistical Anomaly & Outlier Formulas",
      formulas: [
        {
          name: "Median Absolute Deviation (MAD)",
          math: "MAD = Median( | x_i - Median(X) | )",
          symbolic: "MAD = med(|X - med(X)|)",
          plainEnglish: "Measures normal variation without getting distorted by a single massive number. Much better than standard deviation for financial data.",
          example: "Finds the typical deviation size across product lines."
        },
        {
          name: "Robust Z-Score (Anomaly Severity)",
          math: "Robust Z = 0.6745 × (Real Overspend - Median) ÷ MAD",
          symbolic: "Z = 0.6745 × (x - Med) / MAD",
          plainEnglish: "How unusual is this overspending compared to peers? If Z > 2.0, it is an extreme red-flag anomaly.",
          example: "A product with Z = +3.4 is overspending far worse than normal market variation."
        },
        {
          name: "Multi-Month Persistence Count",
          math: "Persistence = Count of months where Real Overspend > 0",
          symbolic: "Persistence = N / 12 Months",
          plainEnglish: "How many months out of 12 did this product waste money? Separates 1-month seasonal accidents from chronic year-long problems.",
          example: "Overspent in 10 out of 12 months = Chronic problem needing immediate fix."
        }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#002C6C] via-[#004B87] to-[#0066A1] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">All Formulas Used in SpendSense AI</h2>
              <p className="text-xs text-blue-100">Simple mathematical explanations with real examples</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {formulaGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0066A1] pb-1 border-b border-slate-200">
                {group.category}
              </h3>

              <div className="space-y-3">
                {group.formulas.map((f, fIdx) => (
                  <div key={fIdx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 hover:bg-blue-50/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0066A1]"></span>
                        {f.name}
                      </h4>
                      <span className="text-[11px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-[#002C6C] self-start sm:self-auto">
                        {f.symbolic}
                      </span>
                    </div>

                    {/* Formula Box */}
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 font-mono text-xs text-slate-900 font-bold overflow-x-auto">
                      {f.math}
                    </div>

                    {/* Simple Explanation */}
                    <div className="text-xs text-slate-700 leading-relaxed">
                      <strong>Simple Meaning:</strong> {f.plainEnglish}
                    </div>

                    {/* Example */}
                    <div className="p-2 bg-blue-50/60 rounded text-[11px] text-slate-600 border border-blue-100">
                      <strong>Concrete Example:</strong> {f.example}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500">All calculations verified against Philips problem statement rules</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#002C6C] hover:bg-slate-900 text-white font-semibold rounded-lg transition-colors"
          >
            Close Formula Guide
          </button>
        </div>
      </div>
    </div>
  );
}
