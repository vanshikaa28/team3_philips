import React, { useState, useMemo } from 'react';
import { 
  AlertTriangle, 
  Search, 
  ArrowUpDown, 
  Filter,
  Lightbulb,
  Sparkles
} from 'lucide-react';

export default function DeviationAnalysisTab({ data, onSelectPair, onOpenTurnaround }) {
  const allPairs = data.all_product_country_pairs;
  const [selectedMarket, setSelectedMarket] = useState('ALL');
  const [selectedFlag, setSelectedFlag] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('real_overspend');
  const [sortAsc, setSortAsc] = useState(false);

  const markets = ['ALL', ...new Set(allPairs.map(p => p.market))];
  const flags = [
    'ALL',
    'FLAGGED: Severe Revenue Drag / Leakage',
    'FLAGGED: Underperforming Revenue',
    'FLAGGED: High Material Revenue Return',
    'FLAGGED: Positive Revenue Return',
    'NEUTRAL - Low Base Volume'
  ];

  const filteredPairs = useMemo(() => {
    return allPairs.filter(p => {
      const matchMkt = selectedMarket === 'ALL' || p.market === selectedMarket;
      const matchFlag = selectedFlag === 'ALL' || p.revenue_return_flag === selectedFlag;
      const matchSearch = searchQuery === '' || 
        p.product_unit_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.country_name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchMkt && matchFlag && matchSearch;
    }).sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortAsc ? valA - valB : valB - valA;
    });
  }, [allPairs, selectedMarket, selectedFlag, searchQuery, sortField, sortAsc]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(val);

  return (
    <div className="space-y-5">
      {/* Action Banner for Turnaround */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Revenue Return Analysis: Percentage vs Actual Amount</h3>
            <p className="text-xs text-slate-500">Flags isolate genuine material revenue return, ignoring misleading percentages on tiny base amounts.</p>
          </div>
        </div>
        <button
          onClick={onOpenTurnaround}
          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Turnaround Playbook</span>
        </button>
      </div>

      {/* Filter and Table Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-3.5 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Market Filter */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-slate-500 font-medium">Market:</span>
              <select
                value={selectedMarket}
                onChange={(e) => setSelectedMarket(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:ring-1 focus:ring-[#0066A1]"
              >
                {markets.map(m => (
                  <option key={m} value={m}>{m === 'ALL' ? 'All Markets' : m}</option>
                ))}
              </select>
            </div>

            {/* Revenue Return Flag Filter */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-slate-500 font-medium">Revenue Flag:</span>
              <select
                value={selectedFlag}
                onChange={(e) => setSelectedFlag(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:ring-1 focus:ring-[#0066A1]"
              >
                {flags.map(f => (
                  <option key={f} value={f}>{f === 'ALL' ? 'All Flags' : f}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search product or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0066A1]"
            />
          </div>
        </div>

        {/* Results Bar */}
        <div className="px-4 py-2 bg-white border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing <strong>{filteredPairs.length}</strong> combinations (Click row for diagnostic)</span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto max-h-[560px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="py-2.5 px-3 cursor-pointer hover:text-slate-900" onClick={() => handleSort('product_unit_name')}>
                  <div className="flex items-center gap-1">Product & Country <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 cursor-pointer hover:text-slate-900" onClick={() => handleSort('market')}>
                  <div className="flex items-center gap-1">Market <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 text-right cursor-pointer hover:text-slate-900" onClick={() => handleSort('sales_actual')}>
                  <div className="flex items-center justify-end gap-1">Actual Sales <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 text-right cursor-pointer hover:text-slate-900" onClick={() => handleSort('revenue_impact_eur')}>
                  <div className="flex items-center justify-end gap-1">Revenue Impact <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 text-right cursor-pointer hover:text-slate-900" onClick={() => handleSort('sales_growth_pct')}>
                  <div className="flex items-center justify-end gap-1">Growth % <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 text-right cursor-pointer hover:text-slate-900" onClick={() => handleSort('total_ap_actual')}>
                  <div className="flex items-center justify-end gap-1">Spend <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3 text-right cursor-pointer hover:text-slate-900" onClick={() => handleSort('real_overspend')}>
                  <div className="flex items-center justify-end gap-1">Real Overspend <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-2.5 px-3">Revenue Return Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPairs.map((p) => {
                const isOver = p.real_overspend > 0;
                let flagBadge = "bg-slate-100 text-slate-700";
                if (p.revenue_return_flag.includes('Severe Revenue Drag')) {
                  flagBadge = "bg-rose-100 text-rose-800 font-bold border border-rose-200";
                } else if (p.revenue_return_flag.includes('Underperforming')) {
                  flagBadge = "bg-amber-100 text-amber-800 font-semibold border border-amber-200";
                } else if (p.revenue_return_flag.includes('High Material')) {
                  flagBadge = "bg-emerald-100 text-emerald-800 font-bold border border-emerald-200";
                } else if (p.revenue_return_flag.includes('Positive')) {
                  flagBadge = "bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100";
                }

                return (
                  <tr 
                    key={p.id}
                    onClick={() => onSelectPair(p)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900">{p.product_unit_name}</div>
                      <div className="text-[10px] text-slate-500">{p.country_name} ({p.country_code})</div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{p.market}</td>
                    <td className="py-2.5 px-3 text-right font-medium text-slate-900">{fmtEUR(p.sales_actual)}</td>
                    <td className="py-2.5 px-3 text-right font-bold">
                      <span className={p.revenue_impact_eur >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                        {p.revenue_impact_eur > 0 ? '+' : ''}{fmtEUR(p.revenue_impact_eur)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold">
                      <span className={p.sales_growth_pct >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                        {p.sales_growth_pct > 0 ? '+' : ''}{p.sales_growth_pct.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-800 font-medium">{fmtEUR(p.total_ap_actual)}</td>
                    <td className="py-2.5 px-3 text-right font-bold">
                      <span className={isOver ? 'text-amber-700' : 'text-emerald-700'}>
                        {isOver ? '+' : ''}{fmtEUR(p.real_overspend)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] inline-block whitespace-nowrap ${flagBadge}`}>
                        {p.revenue_return_flag}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
