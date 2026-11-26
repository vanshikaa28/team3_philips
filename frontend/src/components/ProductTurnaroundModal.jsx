import React, { useState } from 'react';
import { 
  X, 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Repeat, 
  Package, 
  BellRing, 
  Layers,
  DollarSign
} from 'lucide-react';

export default function ProductTurnaroundModal({ playbook, isOpen, onClose }) {
  if (!isOpen || !playbook || playbook.length === 0) return null;

  const [selectedProductIdx, setSelectedProductIdx] = useState(0);
  const activeProduct = playbook[selectedProductIdx];

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  const getIconForPillar = (idx) => {
    switch (idx) {
      case 0: return <Repeat className="w-5 h-5 text-blue-600" />;
      case 1: return <Package className="w-5 h-5 text-purple-600" />;
      case 2: return <BellRing className="w-5 h-5 text-amber-600" />;
      default: return <Sparkles className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#002C6C] via-[#004B87] to-[#0066A1] text-white p-6 relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-200 font-bold uppercase tracking-wider mb-1">
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Turnaround Playbook: From Worst Revenue Return to Best Performer</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Action Plan: Transforming Underperforming Products
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="self-end sm:self-center text-white/80 hover:text-white p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Selector Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2 shrink-0">Select Product:</span>
          {playbook.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedProductIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                selectedProductIdx === idx
                  ? 'bg-[#002C6C] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{p.product_unit_name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded ${
                selectedProductIdx === idx ? 'bg-white/20 text-white' : 'bg-rose-50 text-rose-700 font-bold'
              }`}>
                ROI: {p.sales_roi.toFixed(1)}
              </span>
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Diagnostic Card */}
          <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <h3 className="font-bold text-slate-900 text-base">{activeProduct.product_unit_name} — Diagnostic</h3>
                <span className="bg-rose-100 text-rose-800 text-[11px] font-bold px-2 py-0.5 rounded">
                  Worst Revenue Return
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                {activeProduct.diagnosis}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-rose-200 pt-3 md:pt-0 md:pl-5 text-xs shrink-0">
              <div>
                <div className="text-slate-500 text-[10px] uppercase font-semibold">Total Spend</div>
                <div className="font-bold text-slate-900 text-base">{fmtEUR(activeProduct.total_ap_actual)}</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px] uppercase font-semibold">Total Sales</div>
                <div className="font-bold text-slate-900 text-base">{fmtEUR(activeProduct.sales_actual)}</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px] uppercase font-semibold">Sales ROI</div>
                <div className="font-bold text-rose-600 text-base">€{activeProduct.sales_roi.toFixed(2)}/€</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px] uppercase font-semibold">Real Overspend</div>
                <div className="font-bold text-rose-600 text-base">+{fmtEUR(activeProduct.real_overspend)}</div>
              </div>
            </div>
          </div>

          {/* Turnaround Ideas Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Strategic Turnaround Ideas to Make it a Top Performer</span>
              </h4>
              <span className="text-[11px] text-slate-500">Actionable Execution Pillars</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeProduct.transformation_ideas.map((idea, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3.5 hover:bg-blue-50/40 hover:border-blue-200 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                    {getIconForPillar(idx)}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-900">{idea.pillar}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{idea.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projected Transformation Impact */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-700 text-white rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Projected Outcome After Turnaround</span>
              </div>
              <p className="text-sm text-white font-medium max-w-2xl leading-relaxed">
                {activeProduct.projected_impact}
              </p>
            </div>
            <div className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-xs font-bold text-center shrink-0">
              Top Performer Target
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500">Designed for Philips Executive Management Review</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-colors"
          >
            Close Playbook
          </button>
        </div>
      </div>
    </div>
  );
}
