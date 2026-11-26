import React from 'react';
import { 
  BrainCircuit, 
  Lightbulb, 
  Target, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function StrategicCommentaryTab({ data, setActiveTab }) {
  const portfolio = data.portfolio;
  const kpis = portfolio.kpis;
  const pillars = portfolio.strategic_pillars;

  const fmtEUR = (val) => new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold border border-purple-200 mb-2">
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>Executive Decision Support: Actionable Strategic Commentary</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Portfolio Commentary & Optimization Roadmap
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
          Statistically derived financial commentaries designed to maximize ROI across Philips' €650M annual marketing envelope.
          Transforming retrospective deviation detection into proactive capital allocation.
        </p>
      </div>

      {/* Executive Synthesis Card */}
      <div className="bg-gradient-to-br from-[#002C6C] via-[#004B87] to-[#0066A1] text-white rounded-xl p-6 shadow-md">
        <div className="flex items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" />
          <span>Chief Marketing & Financial Officer Briefing</span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold mb-3">Portfolio Executive Synthesis</h3>
        <p className="text-sm text-blue-50 leading-relaxed max-w-4xl">
          {portfolio.executive_summary}
        </p>

        {/* 4 Quantitative Pillars inside synthesis */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/15 text-xs">
          <div>
            <div className="text-blue-200 text-[11px]">Total A&P Deployed</div>
            <div className="text-xl font-bold text-white mt-0.5">{fmtEUR(kpis.total_ap_actual)}</div>
            <div className="text-[10px] text-blue-200/80">Across 18 Product Units</div>
          </div>
          <div>
            <div className="text-blue-200 text-[11px]">Legitimate Justified Spend</div>
            <div className="text-xl font-bold text-emerald-300 mt-0.5">{fmtEUR(kpis.total_justified_spend)}</div>
            <div className="text-[10px] text-blue-200/80">Protected by Sales Growth</div>
          </div>
          <div>
            <div className="text-blue-200 text-[11px]">True Spending Leakage</div>
            <div className="text-xl font-bold text-amber-300 mt-0.5">{fmtEUR(kpis.total_real_overspend)}</div>
            <div className="text-[10px] text-blue-200/80">Isolated Unexplained Delta</div>
          </div>
          <div>
            <div className="text-blue-200 text-[11px]">Target Recoverable Value</div>
            <div className="text-xl font-bold text-purple-200 mt-0.5">{fmtEUR(kpis.high_priority_exposure * 0.75)}</div>
            <div className="text-[10px] text-blue-200/80">Actionable Remediation</div>
          </div>
        </div>
      </div>

      {/* 3 Strategic Action Pillars */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#0066A1]" />
            <span>Three Strategic Action Pillars for Philips Leadership</span>
          </h3>
          <span className="text-xs text-slate-500">Targeted Interventions</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold bg-blue-50 text-[#0066A1] px-2.5 py-1 rounded-full border border-blue-200">
                    Pillar #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Est. Savings: {fmtEUR(pillar.estimated_savings_eur)}</span>
                  </div>
                </div>

                <h4 className="text-base font-bold text-slate-900">{pillar.title}</h4>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs space-y-1">
                  <div className="font-semibold text-slate-800 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>Data Finding:</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{pillar.finding}</p>
                </div>

                <div className="p-3 bg-blue-50/60 rounded-lg border border-blue-100 text-xs space-y-1">
                  <div className="font-semibold text-[#002C6C] flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-[#0066A1]" />
                    <span>Strategic Recommendation:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{pillar.recommendation}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Implementation Window:</span>
                <span className="font-semibold text-slate-800">Q1 - Q2 Immediate</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Governance & Action Plan Callout */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-slate-900">Ready to simulate potential savings under different budget cuts?</h4>
          <p className="text-xs text-slate-600">Use the interactive What-If Simulator to test spend reduction percentages against sales elasticity.</p>
        </div>
        <button
          onClick={() => setActiveTab('simulator')}
          className="bg-[#0066A1] hover:bg-[#002C6C] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2 shrink-0 shadow-sm"
        >
          <span>Launch What-If Simulator</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
