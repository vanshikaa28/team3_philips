import React, { useState } from 'react';
import { 
  Trophy, 
  ShieldAlert, 
  Award, 
  Lightbulb,
  Sparkles
} from 'lucide-react';

export default function MarketRankingsTab({ data, onSelectPair, onOpenTurnaround }) {
  const rankings = data.market_rankings;
  const marketNames = Object.keys(rankings);
  const [activeMarket, setActiveMarket] = useState(marketNames[0] || 'Western Europe');

  const currentMarketData = rankings[activeMarket];
  const summary = currentMarketData.market_summary;

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(val);

  return (
    <div className="space-y-5">
      {/* Market Selector & Summary Bar */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#0066A1]" />
          <h2 className="text-base font-bold text-slate-900">Market Rankings: 3 Best & 3 Worst Performers</h2>
        </div>
        <button
          onClick={onOpenTurnaround}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors shadow-sm self-start md:self-auto"
        >
          <Lightbulb className="w-4 h-4 text-amber-900" />
          <span>Turnaround Ideas Dialogue</span>
        </button>
      </div>

      {/* Market Tabs */}
      <div className="flex flex-wrap gap-2">
        {marketNames.map((mkt) => {
          const isActive = activeMarket === mkt;
          return (
            <button
              key={mkt}
              onClick={() => setActiveMarket(mkt)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-[#002C6C] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{mkt}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded ${
                isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {rankings[mkt].market_summary.total_pairs} pairs
              </span>
            </button>
          );
        })}
      </div>

      {/* 3 Best vs 3 Worst Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* TOP 3 BEST (GREEN) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-emerald-200">
            <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-sm">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Top 3 Best in {activeMarket}</span>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
              Efficiency Champions
            </span>
          </div>

          {currentMarketData.best_3.map((pair, idx) => (
            <div 
              key={idx}
              onClick={() => onSelectPair(pair)}
              className="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm hover:border-emerald-400 transition-all cursor-pointer relative"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-black text-[11px] flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{pair.product_unit_name}</h4>
                    <div className="text-[10px] text-slate-500">{pair.country_name} ({pair.country_code})</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-700">
                    {pair.real_overspend <= 0 ? `${fmtEUR(Math.abs(pair.real_overspend))} Savings` : `${fmtEUR(pair.real_overspend)} Controlled`}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-medium">ROI: €{pair.sales_roi_actual.toFixed(2)}/€</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1.5 px-2 bg-emerald-50/60 rounded text-[11px] mb-2 font-medium">
                <div>Spend: <span className="font-bold text-slate-900">{fmtEUR(pair.total_ap_actual)}</span></div>
                <div>Sales: <span className="font-bold text-emerald-800">{fmtEUR(pair.sales_actual)}</span></div>
                <div>Growth: <span className="font-bold text-emerald-700">+{pair.sales_growth_pct.toFixed(2)}%</span></div>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50 p-2 rounded">
                {pair.action}
              </p>
            </div>
          ))}
        </div>

        {/* TOP 3 WORST (RED) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-rose-200">
            <div className="flex items-center gap-1.5 text-rose-900 font-bold text-sm">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Top 3 Worst in {activeMarket}</span>
            </div>
            <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">
              Spending Leakage
            </span>
          </div>

          {currentMarketData.worst_3.map((pair, idx) => (
            <div 
              key={idx}
              onClick={() => onSelectPair(pair)}
              className="bg-white rounded-xl p-4 border border-rose-200 shadow-sm hover:border-rose-400 transition-all cursor-pointer relative"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white font-black text-[11px] flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{pair.product_unit_name}</h4>
                    <div className="text-[10px] text-slate-500">{pair.country_name} ({pair.country_code})</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-rose-700">
                    +{fmtEUR(pair.real_overspend)}
                  </div>
                  <div className="text-[10px] text-rose-600 font-medium">Unexplained Leakage</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1.5 px-2 bg-rose-50/60 rounded text-[11px] mb-2 font-medium">
                <div>Spend: <span className="font-bold text-slate-900">{fmtEUR(pair.total_ap_actual)}</span></div>
                <div>Sales: <span className="font-bold text-slate-900">{fmtEUR(pair.sales_actual)}</span></div>
                <div>Z-Score: <span className="font-bold text-rose-700">{pair.annual_robust_z.toFixed(2)} (MAD)</span></div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50 p-2 rounded flex-1">
                  {pair.action}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenTurnaround();
                  }}
                  className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-[10px] rounded-lg transition-colors flex items-center gap-1 shrink-0"
                >
                  <Lightbulb className="w-3 h-3" />
                  <span>Turnaround</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
