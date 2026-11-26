import React from 'react';
import { 
  X, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  Scale, 
  Layers, 
  Building2, 
  Globe, 
  PieChart, 
  Calendar
} from 'lucide-react';

export default function ProductDeepDiveModal({ pair, onClose }) {
  if (!pair) return null;

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
  const isOver = pair.real_overspend > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#002C6C] to-[#0066A1] text-white p-6 relative">
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs text-blue-200 mb-1">
            <Globe className="w-3.5 h-3.5" />
            <span>{pair.market || pair.assigned_market}</span>
            <span>•</span>
            <span>{pair.country_name} ({pair.country_code})</span>
            <span>•</span>
            <span>Catalog Code: {pair.product_unit_code}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {pair.product_unit_name}
          </h2>

          <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${
              isOver ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400 text-slate-950'
            }`}>
              {isOver ? `Real Overspend: +${fmtEUR(pair.real_overspend)}` : `Spend Savings: ${fmtEUR(Math.abs(pair.real_overspend))}`}
            </span>
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full border border-white/20 text-white">
              Status: {pair.anomaly_status || (isOver ? 'Investigate' : 'Normal')}
            </span>
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full border border-white/20 text-white font-mono">
              Robust Z: {Number(pair.annual_robust_z || 0).toFixed(2)} (MAD)
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px]">Actual Spend</div>
              <div className="text-base font-bold text-slate-900 mt-0.5">{fmtEUR(pair.total_ap_actual)}</div>
              <div className="text-[10px] text-slate-400">Budget: {fmtEUR(pair.total_ap_budget)}</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px]">Allowed Spend</div>
              <div className="text-base font-bold text-slate-900 mt-0.5">{fmtEUR(pair.allowed_spend)}</div>
              <div className="text-[10px] text-slate-400">Sales Allowance</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px]">Actual Sales</div>
              <div className="text-base font-bold text-slate-900 mt-0.5">{fmtEUR(pair.actual_sales)}</div>
              <div className={`text-[10px] font-semibold ${pair.sales_growth_pct >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {pair.sales_growth_pct > 0 ? '+' : ''}{Number(pair.sales_growth_pct || 0).toFixed(1)}% growth
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-slate-500 text-[11px]">Marketing ROI</div>
              <div className="text-base font-bold text-purple-700 mt-0.5">€{Number(pair.sales_roi_actual || 0).toFixed(2)}/€</div>
              <div className="text-[10px] text-slate-400">Budget: €{Number(pair.sales_roi_budget || 0).toFixed(2)}</div>
            </div>
          </div>

          {/* Variance Decomposition */}
          <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 text-xs space-y-2">
            <div className="font-bold text-[#002C6C] text-sm">Philips Variance Decomposition:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <div className="text-slate-500 text-[11px]">Traditional Budget Variance:</div>
                <div className="text-sm font-bold text-slate-900">{fmtEUR(pair.traditional_variance)}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Unadjusted spend delta</div>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-blue-100">
                <div className="text-slate-500 text-[11px]">Sales-Justified Spending:</div>
                <div className="text-sm font-bold text-emerald-700">{fmtEUR(pair.justified_spend)}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Permitted due to sales expansion</div>
              </div>
            </div>
          </div>

          {/* Local vs Central Split */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-800">Expenditure Origin Split</span>
              <span className="text-slate-500 text-[11px]">
                {Number(pair.central_spend_share_pct || 0).toFixed(0)}% Central / {Number(pair.local_spend_share_pct || (100 - (pair.central_spend_share_pct || 0))).toFixed(0)}% Local
              </span>
            </div>
            <div className="h-4 rounded-full bg-slate-200 flex overflow-hidden">
              <div 
                className="bg-[#0066A1]" 
                style={{ width: `${pair.local_spend_share_pct || (100 - (pair.central_spend_share_pct || 0))}%` }}
                title="Local Spend"
              ></div>
              <div 
                className="bg-purple-600" 
                style={{ width: `${pair.central_spend_share_pct || 0}%` }}
                title="Central Spend"
              ></div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 pt-1">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#0066A1]"></span>Local A&P Campaign</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-600"></span>Central Allocation</span>
            </div>
          </div>

          {/* Narrative Commentary */}
          {pair.commentary && (
            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-900">Generated Statistically Backed Commentary:</div>
              <p className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-700 leading-relaxed">
                {pair.commentary}
              </p>
              {pair.root_cause && (
                <div className="text-slate-700 text-xs">
                  <strong>Root Cause:</strong> {pair.root_cause}
                </div>
              )}
              {pair.action && (
                <div className="text-blue-800 text-xs font-medium">
                  <strong>Recommended Action:</strong> {pair.action}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors"
          >
            Close Diagnostic
          </button>
        </div>
      </div>
    </div>
  );
}
