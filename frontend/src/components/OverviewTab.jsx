import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Scale, 
  CheckCircle2, 
  AlertCircle,
  Lightbulb,
  ArrowRight,
  PieChart as PieIcon,
  ChevronRight,
  Calculator
} from 'lucide-react';

export default function OverviewTab({ data, setActiveTab, onOpenTurnaround, onOpenFormulas }) {
  const kpis = data.portfolio.kpis;
  const trends = data.monthly_trends;
  const markets = data.market_summary;
  const worstProds = data.worst_products_playbook || [];
  const topWorst = worstProds[0] || null;

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(val);

  const maxMonthlySpend = Math.max(...trends.map(t => Math.max(t.total_ap_actual, t.total_ap_budget, t.allowed_spend)));

  return (
    <div className="space-y-4">
      {/* Simple Concept Banner */}
      <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066A1]">
            How Philips Evaluates Marketing Money
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Spending more than budget is okay — if sales grew too!
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            If a country sells 20% more products, it earns the right to spend 20% more on advertising. 
            We only flag spending as <strong>Real Overspend</strong> when marketing costs went up without bringing in sales.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs space-y-1.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-800">The Core Rule:</span>
            <button 
              onClick={onOpenFormulas}
              className="text-[#0066A1] hover:underline font-semibold text-[11px] flex items-center gap-1"
            >
              <Calculator className="w-3 h-3" />
              <span>See Formula</span>
            </button>
          </div>
          <div className="font-mono text-[11px] bg-white px-2 py-1 rounded border border-slate-200 text-[#002C6C] font-bold">
            Real Overspend = Spend - (Budget × Sales ÷ Target)
          </div>
        </div>
      </div>

      {/* Top Warning Alert for Worst Product */}
      {topWorst && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-3.5 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-amber-100">Top Problem Product Identified</div>
              <div className="text-xs sm:text-sm font-bold">
                {topWorst.product_unit_name}: Low return of only €{topWorst.sales_roi.toFixed(2)} sales per €1 spent.
              </div>
            </div>
          </div>
          <button
            onClick={onOpenTurnaround}
            className="px-3 py-1.5 bg-white text-slate-900 hover:bg-amber-50 font-bold text-xs rounded-lg transition-colors shadow-sm shrink-0 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Turnaround Plan</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
          </button>
        </div>
      )}

      {/* 5 Simple Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">1. Money Spent</div>
          <div className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{fmtEUR(kpis.total_ap_actual)}</div>
          <div className="text-[10px] text-slate-400">Target: {fmtEUR(kpis.total_ap_budget)}</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">2. Sales Generated</div>
          <div className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{fmtEUR(kpis.total_actual_sales)}</div>
          <div className="text-[10px] text-emerald-600 font-semibold">
            +{((kpis.total_actual_sales - kpis.total_budget_sales) / kpis.total_budget_sales * 100).toFixed(2)}% vs Target
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-amber-200 bg-amber-50/30 shadow-sm">
          <div className="text-[11px] font-bold text-amber-800">3. Real Overspend (Waste)</div>
          <div className="text-lg sm:text-xl font-bold text-amber-900 mt-0.5">
            {kpis.total_real_overspend > 0 ? '+' : ''}{fmtEUR(kpis.total_real_overspend)}
          </div>
          <div className="text-[10px] text-amber-700">Spend not backed by sales</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-sm">
          <div className="text-[11px] font-bold text-emerald-800">4. Earned Allowance</div>
          <div className="text-lg sm:text-xl font-bold text-emerald-900 mt-0.5">{fmtEUR(kpis.total_justified_spend)}</div>
          <div className="text-[10px] text-emerald-700">Extra spend allowed by sales</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">5. Sales per €1 Spent</div>
          <div className="text-lg sm:text-xl font-bold text-purple-700 mt-0.5">€{kpis.portfolio_sales_roi.toFixed(2)}</div>
          <div className="text-[10px] text-slate-400">Overall return ratio</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-2 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Monthly Spending vs Earned Allowance</h3>
              <p className="text-[10px] text-slate-500">Blue bar = Actual spend. Green line = Fair earned ceiling.</p>
            </div>
            <div className="flex items-center gap-2.5 text-[11px]">
              <span className="flex items-center gap-1 text-slate-600"><span className="w-2 h-2 rounded-sm bg-[#0066A1]"></span>Spend</span>
              <span className="flex items-center gap-1 text-slate-600"><span className="w-2 h-0.5 bg-emerald-500"></span>Earned Limit</span>
            </div>
          </div>

          <div className="h-48 flex items-end justify-between gap-1 pt-3 pb-1 border-b border-slate-100">
            {trends.map((t) => {
              const actualH = (t.total_ap_actual / maxMonthlySpend) * 100;
              const allowH = (t.allowed_spend / maxMonthlySpend) * 100;

              return (
                <div key={t.month} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-1 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg pointer-events-none z-20 whitespace-nowrap">
                    <div className="font-bold text-white">{t.month_name}</div>
                    <div>Spent: {fmtEUR(t.total_ap_actual)}</div>
                    <div>Allowed: {fmtEUR(t.allowed_spend)}</div>
                    <div className={t.real_overspend > 0 ? 'text-amber-300 font-bold' : 'text-emerald-300 font-bold'}>
                      Waste: {fmtEUR(t.real_overspend)}
                    </div>
                  </div>

                  <div className="w-full flex items-end justify-center h-full relative">
                    <div className="w-3 sm:w-4 bg-[#0066A1] hover:bg-blue-600 rounded-t-sm relative" style={{ height: `${actualH}%` }}>
                      <div className="absolute w-4 sm:w-5 -left-0.5 h-0.5 bg-emerald-500 z-10" style={{ bottom: `${allowH}%` }}></div>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1">{t.month_name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Central vs Local Split */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Where Money Was Spent</h3>
              <PieIcon className="w-4 h-4 text-[#0066A1]" />
            </div>

            <div className="my-3">
              <div className="h-5 w-full rounded-full bg-slate-100 flex overflow-hidden p-0.5 gap-0.5">
                <div 
                  className="bg-[#0066A1] rounded-l-full flex items-center justify-center text-[9px] text-white font-bold"
                  style={{ width: `${kpis.local_share_pct}%` }}
                >
                  {kpis.local_share_pct.toFixed(0)}% Local
                </div>
                <div 
                  className="bg-purple-600 rounded-r-full flex items-center justify-center text-[9px] text-white font-bold"
                  style={{ width: `${kpis.central_share_pct}%` }}
                >
                  {kpis.central_share_pct.toFixed(0)}% Central
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 bg-blue-50/60 rounded flex justify-between border border-blue-100">
                <span className="font-semibold text-slate-800">Local Ads (Countries)</span>
                <span className="font-bold text-slate-900">{fmtEUR(kpis.total_local_ap)}</span>
              </div>
              <div className="p-2 bg-purple-50/60 rounded flex justify-between border border-purple-100">
                <span className="font-semibold text-slate-800">Central Ads (HQ Brand)</span>
                <span className="font-bold text-slate-900">{fmtEUR(kpis.total_central_ap)}</span>
              </div>
            </div>
          </div>

          <div className="mt-3 p-2 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-600">
            <strong>Simple Note:</strong> Half the budget (50.6%) comes from Central HQ. Tying this to local sales saves money.
          </div>
        </div>
      </div>

      {/* Market Breakdown Table */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900">All 6 Markets: Quick Overview</h3>
          <button 
            onClick={() => setActiveTab('rankings')}
            className="text-xs font-semibold text-[#0066A1] hover:underline flex items-center gap-1"
          >
            <span>See 3 Best & 3 Worst</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
              <tr>
                <th className="py-2 px-3">Market</th>
                <th className="py-2 px-3">Combos</th>
                <th className="py-2 px-3">Money Spent</th>
                <th className="py-2 px-3">Sales Generated</th>
                <th className="py-2 px-3">Real Overspend</th>
                <th className="py-2 px-3">Allowed Earned</th>
                <th className="py-2 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {markets.map((m) => (
                <tr key={m.market} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2 px-3 font-bold text-slate-900">{m.market}</td>
                  <td className="py-2 px-3 text-slate-600">{m.total_pairs}</td>
                  <td className="py-2 px-3 font-semibold text-slate-800">{fmtEUR(m.total_ap_actual)}</td>
                  <td className="py-2 px-3 text-slate-700">{fmtEUR(m.actual_sales)}</td>
                  <td className="py-2 px-3">
                    <span className={`font-semibold px-1.5 py-0.5 rounded text-[10px] ${
                      m.real_overspend > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {m.real_overspend > 0 ? '+' : ''}{fmtEUR(m.real_overspend)}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-medium text-emerald-700">{fmtEUR(m.justified_spend)}</td>
                  <td className="py-2 px-3">
                    {m.high_priority_count > 0 ? (
                      <span className="bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded text-[10px] font-bold">
                        {m.high_priority_count} Overspenders
                      </span>
                    ) : (
                      <span className="text-slate-400">Good</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
