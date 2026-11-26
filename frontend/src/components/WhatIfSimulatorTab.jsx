import React, { useState } from 'react';
import { 
  Sliders, 
  RotateCcw, 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  Sparkles, 
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export default function WhatIfSimulatorTab({ data }) {
  const kpis = data.portfolio.kpis;
  
  // Interactive Simulation State
  const [outlierCutPct, setOutlierCutPct] = useState(20);
  const [centralCapPct, setCentralCapPct] = useState(15);
  const [salesRetentionPct, setSalesRetentionPct] = useState(95);

  const baseSpend = kpis.total_ap_actual;
  const baseSales = kpis.total_actual_sales;
  const highPriorityLeakage = kpis.high_priority_exposure;
  const centralSpend = kpis.total_central_ap;

  // Real-time Calculations
  const outlierSavings = highPriorityLeakage * (outlierCutPct / 100);
  const centralSavings = centralSpend * (centralCapPct / 100);
  const totalSpendSavings = outlierSavings + centralSavings;
  const newProjectedSpend = Math.max(0, baseSpend - totalSpendSavings);

  // Sales Impact based on retention rate
  const newProjectedSales = baseSales * (salesRetentionPct / 100);
  const newProjectedROI = newProjectedSpend > 0 ? (newProjectedSales / newProjectedSpend) : 0;
  const roiImprovementPct = kpis.portfolio_sales_roi > 0 
    ? ((newProjectedROI - kpis.portfolio_sales_roi) / kpis.portfolio_sales_roi) * 100 
    : 0;

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  const handleApplyPreset = (cut, cap, ret) => {
    setOutlierCutPct(cut);
    setCentralCapPct(cap);
    setSalesRetentionPct(ret);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0066A1] text-xs font-semibold border border-blue-200 mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>Interactive Decision Modeling: Scenario Simulator</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              A&P Spend Optimization & Savings Forecaster
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl">
              Model the financial impact of capping unexplained overspend and rationalizing central allocations.
              Test sensitivity against sales volume retention to verify bottom-line marketing margin gains.
            </p>
          </div>
          <button
            onClick={() => handleApplyPreset(20, 15, 95)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">Strategy Presets:</span>
          <button
            onClick={() => handleApplyPreset(10, 5, 98)}
            className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
              outlierCutPct === 10 && centralCapPct === 5 ? 'bg-[#002C6C] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1. Conservative Clawback (10% Cut)
          </button>
          <button
            onClick={() => handleApplyPreset(25, 15, 95)}
            className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
              outlierCutPct === 25 && centralCapPct === 15 ? 'bg-[#002C6C] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2. Balanced Optimization (Recommended)
          </button>
          <button
            onClick={() => handleApplyPreset(40, 25, 90)}
            className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
              outlierCutPct === 40 && centralCapPct === 25 ? 'bg-[#002C6C] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            3. Aggressive Turnaround (40% Cut)
          </button>
        </div>
      </div>

      {/* Simulator Grid: Controls on Left, Live Results on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Controls (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#0066A1]" />
            <span>Simulation Policy Levers</span>
          </h3>

          {/* Lever 1: Outlier Cut */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-800">1. High-Priority Anomaly Spend Reduction</span>
              <span className="font-bold text-[#0066A1] bg-blue-50 px-2 py-0.5 rounded border border-blue-200 text-sm">
                {outlierCutPct}%
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="60" 
              step="5" 
              value={outlierCutPct} 
              onChange={(e) => setOutlierCutPct(Number(e.target.value))}
              className="w-full accent-[#0066A1] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>0% (Status Quo)</span>
              <span>Targeting {kpis.high_priority_count} Chronic Deviations</span>
              <span>60% (Max)</span>
            </div>
          </div>

          {/* Lever 2: Central Cap */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-800">2. Central A&P Allocation Efficiency Cap</span>
              <span className="font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 text-sm">
                {centralCapPct}%
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="40" 
              step="5" 
              value={centralCapPct} 
              onChange={(e) => setCentralCapPct(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>0% (Uncapped)</span>
              <span>Right-sizing {kpis.central_share_pct.toFixed(0)}% Central Share</span>
              <span>40% (Strict)</span>
            </div>
          </div>

          {/* Lever 3: Sales Retention */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-800">3. Expected Sales Volume Retention</span>
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-sm">
                {salesRetentionPct}%
              </span>
            </div>
            <input 
              type="range" 
              min="75" 
              max="100" 
              step="1" 
              value={salesRetentionPct} 
              onChange={(e) => setSalesRetentionPct(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>75% (High Elasticity)</span>
              <span>Top-line Preservation</span>
              <span>100% (Zero Sales Loss)</span>
            </div>
          </div>

          {/* Context note */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-800">Methodology Note:</div>
            <p>
              Simulations apply reductions specifically to unjustified real overspend in underperforming pairs,
              leaving high-efficiency growth drivers untouched.
            </p>
          </div>
        </div>

        {/* RIGHT: Real-Time Projected Outcomes (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Projected Optimization Outcomes</span>
            </h3>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Live Calculated
            </span>
          </div>

          {/* Big Savings Highlight Card */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-6 rounded-xl shadow-md">
            <div className="text-xs uppercase tracking-wider text-emerald-100 font-bold">Total Annual Net Cost Savings</div>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
              {fmtEUR(totalSpendSavings)}
            </div>
            <p className="text-xs text-emerald-100 mt-2">
              Achieved by clawing back €{fmtEUR(outlierSavings)} from chronic leakage pairs and capturing €{fmtEUR(centralSavings)} in central campaign efficiencies.
            </p>
          </div>

          {/* 3 Metrics Comparison Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">New Total Spend</div>
              <div className="text-lg font-bold text-slate-900 mt-1">{fmtEUR(newProjectedSpend)}</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                -{((totalSpendSavings / baseSpend) * 100).toFixed(1)}% reduction
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Projected Sales</div>
              <div className="text-lg font-bold text-slate-900 mt-1">{fmtEUR(newProjectedSales)}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {salesRetentionPct}% retained volume
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Marketing ROI</div>
              <div className="text-lg font-bold text-purple-700 mt-1">€{newProjectedROI.toFixed(2)}/€</div>
              <div className="text-[11px] text-purple-600 font-semibold mt-0.5">
                +{roiImprovementPct.toFixed(1)}% efficiency gain
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="pt-2">
            <div className="text-xs font-bold text-slate-900 mb-2">Baseline vs Simulated Comparison:</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-semibold">
                  <tr>
                    <th className="p-2.5">Dimension</th>
                    <th className="p-2.5">Current Actual</th>
                    <th className="p-2.5 text-emerald-700">Simulated Policy</th>
                    <th className="p-2.5 text-right">Variance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2.5 font-medium text-slate-700">Total Advertising Spend</td>
                    <td className="p-2.5 text-slate-900">{fmtEUR(baseSpend)}</td>
                    <td className="p-2.5 font-bold text-emerald-700">{fmtEUR(newProjectedSpend)}</td>
                    <td className="p-2.5 text-right font-semibold text-emerald-600">-{fmtEUR(totalSpendSavings)}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium text-slate-700">Annual Net Sales</td>
                    <td className="p-2.5 text-slate-900">{fmtEUR(baseSales)}</td>
                    <td className="p-2.5 font-bold text-slate-900">{fmtEUR(newProjectedSales)}</td>
                    <td className="p-2.5 text-right text-slate-500">{fmtEUR(newProjectedSales - baseSales)}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium text-slate-700">Sales Productivity (ROI)</td>
                    <td className="p-2.5 text-slate-900">€{kpis.portfolio_sales_roi.toFixed(2)}</td>
                    <td className="p-2.5 font-bold text-purple-700">€{newProjectedROI.toFixed(2)}</td>
                    <td className="p-2.5 text-right font-bold text-purple-600">+{roiImprovementPct.toFixed(1)}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
