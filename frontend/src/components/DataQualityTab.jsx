import React, { useState } from 'react';
import { 
  Database, 
  CheckCircle, 
  AlertTriangle, 
  Copy, 
  Filter, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  FileText,
  RefreshCw,
  Search
} from 'lucide-react';

export default function DataQualityTab({ data }) {
  const dq = data.data_quality;
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = dq.audit_logs.filter(log => 
    log.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ETL Quality Assurance: Slide 2 Hackathon Mandatory Requirement</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Data Quality Pipeline & Governance Audit
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              Transparent reporting of all transformation stages: raw transaction ingestion, duplicate remediation,
              Treasury currency normalization, product reference mapping, and finance rule market classification.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
              100%
            </div>
            <div>
              <div className="font-bold text-slate-800">Cleaned & Reconciled</div>
              <div className="text-slate-500">8,752 Active Transaction Rows</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pipeline Stage Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Step 1: Ingestion & Deduplication */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-bold text-[#0066A1]">STAGE 1: DEDUPLICATION</span>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">Ingestion</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{dq.raw_rows.toLocaleString()}</div>
            <div className="text-xs text-slate-500 mt-0.5">Raw transaction records ingested</div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Duplicate Rows Dropped:</span>
              <span className="font-bold text-rose-600">-{dq.duplicate_rows_removed} (28 pairs)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Clean Rows Retained:</span>
              <span className="font-bold text-emerald-600">{dq.clean_rows.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Step 2: Currency Conversion */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-bold text-purple-600">STAGE 2: CURRENCY (RULE 2)</span>
              <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-medium">Treasury</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{dq.currencies_converted} Currencies</div>
            <div className="text-xs text-slate-500 mt-0.5">All normalized into Euro (EUR)</div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Conversion Method:</span>
              <span className="font-semibold text-purple-700">Division (/) by Rate</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Rate Definition:</span>
              <span className="font-semibold text-slate-700">Local per 1 EUR</span>
            </div>
          </div>
        </div>

        {/* Step 3: Rule 1 Market Assignment */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-bold text-amber-600">STAGE 3: MARKET (RULE 1)</span>
              <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-medium">Classification</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{dq.business_indicator_overrides.toLocaleString()} Rows</div>
            <div className="text-xs text-slate-500 mt-0.5">Assigned to shared 'Business' market</div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Trigger 1: Global Business</span>
              <span className="font-semibold text-amber-700">business_indicator = 'Y'</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Trigger 2: No Market Code</span>
              <span className="font-semibold text-amber-700">business_code = 'NON'</span>
            </div>
          </div>
        </div>

        {/* Step 4: Missing Data & Imputation */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-bold text-emerald-600">STAGE 4: DATA INTEGRITY</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-medium">Audit</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{dq.missing_actuals + dq.missing_budgets} Anomalies</div>
            <div className="text-xs text-slate-500 mt-0.5">Missing ledger cells isolated</div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Missing Actual Amounts:</span>
              <span className="font-bold text-slate-700">{dq.missing_actuals} rows</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Missing Budget Amounts:</span>
              <span className="font-bold text-slate-700">{dq.missing_budgets} rows</span>
            </div>
          </div>
        </div>
      </div>

      {/* Deep-Dive: Finance Rules Implementation Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <div className="w-7 h-7 rounded-full bg-blue-100 text-[#0066A1] flex items-center justify-center text-xs font-black">1</div>
            <h3>Rule 1: Where Each Row Belongs</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Every country belongs to a geographic market, but some rows are reported in one shared market called 
            <strong> Business</strong> instead. This happens when a row is marked as 
            <em> global business (indicator = 'Y')</em>, or when it has <em>no specific market code ('NON')</em>. Either condition is sufficient.
          </p>
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs space-y-1">
            <div className="font-semibold text-slate-800">Resulting Market Distribution:</div>
            <div className="text-slate-600">6 Markets: Western Europe, Greater China, North America, Central Eastern Europe, Growth Markets, Business.</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <div className="w-7 h-7 rounded-full bg-blue-100 text-[#0066A1] flex items-center justify-center text-xs font-black">2</div>
            <h3>Rule 2: One Language for Money</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Treasury publishes one rate per currency: <em>how many local units one euro buys</em>.
            Because the rate is a Direct Quote (Local per EUR), conversion to EUR requires division:
            <code className="block bg-slate-100 p-1.5 rounded text-[11px] font-mono mt-1 text-slate-800">
              EUR_Amount = Local_Amount / local_currency_per_eur
            </code>
          </p>
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs space-y-1">
            <div className="font-semibold text-slate-800">Accounting Sign Normalization:</div>
            <div className="text-slate-600">A&P expenses stored as negative ledger debits are inverted to positive spending for intuitive executive analysis.</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <div className="w-7 h-7 rounded-full bg-blue-100 text-[#0066A1] flex items-center justify-center text-xs font-black">3</div>
            <h3>Rule 3: A Fair View of Spending</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            A manager who spends more than budgeted is not in trouble if sales grew by the same proportion.
            Only expenditure beyond the sales-earned allowance is real overspend:
            <code className="block bg-slate-100 p-1.5 rounded text-[11px] font-mono mt-1 text-slate-800">
              Real Overspend = A - (B × S_a / S_b)
            </code>
          </p>
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs space-y-1">
            <div className="font-semibold text-slate-800">Traditional vs Real Variance:</div>
            <div className="text-slate-600">Traditional Variance = Real Overspend + Justified Spend. Eliminates false positives.</div>
          </div>
        </div>
      </div>

      {/* Audit Log Stream */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Transformation Execution Audit Log</h3>
            <p className="text-xs text-slate-500">Chronological verification trace generated during ETL pipeline run</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search audit trail..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0066A1]"
            />
          </div>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {filteredLogs.map((log, idx) => (
            <div key={idx} className="p-3 bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-lg border border-slate-200/60 flex items-start gap-3 text-xs">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-slate-700 font-mono text-[11px] leading-relaxed">{log}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
