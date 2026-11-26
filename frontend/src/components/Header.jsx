import React from 'react';
import { 
  BarChart3, 
  Database, 
  AlertTriangle, 
  Trophy, 
  BrainCircuit, 
  Sliders, 
  Download,
  Lightbulb,
  Calculator
} from 'lucide-react';

export default function Header({ activeTab, setActiveTab, data, onOpenTurnaround, onOpenFormulas }) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'data-quality', label: 'Data Cleaning', icon: Database, badge: '8,780 Rows' },
    { id: 'deviations', label: 'Revenue & Spend Flags', icon: AlertTriangle, badge: 'Flags' },
    { id: 'rankings', label: 'Market Rankings', icon: Trophy, badge: '3 Best / 3 Worst' },
    { id: 'strategy', label: 'Action Plan', icon: BrainCircuit },
    { id: 'simulator', label: 'Savings Simulator', icon: Sliders },
  ];

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "spendsense_analytics_data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <header className="bg-gradient-to-r from-[#002C6C] via-[#004B87] to-[#0066A1] text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 border-b border-blue-400/20">
        <div className="flex items-center space-x-3">
          <div className="bg-white px-2.5 py-0.5 rounded shadow-sm flex items-center justify-center">
            <span className="text-[#002C6C] font-black tracking-widest text-base font-sans">PHILIPS</span>
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
              SpendSense AI
              <span className="text-[10px] bg-blue-500/30 text-blue-200 border border-blue-400/40 px-2 py-0.2 rounded-full font-medium">
                Advertising Analytics
              </span>
            </h1>
          </div>
        </div>

        {/* Global Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* All Formulas Button */}
          <button
            onClick={onOpenFormulas}
            className="flex items-center gap-1.5 bg-blue-600/60 hover:bg-blue-600 transition-colors text-white font-bold px-3 py-1.5 rounded-lg border border-blue-400/40 shadow-sm"
            title="View all formulas used in the project with simple explanations"
          >
            <Calculator className="w-3.5 h-3.5 text-blue-200" />
            <span>All Formulas (Cheat Sheet)</span>
          </button>

          {/* Turnaround Dialogue Box Button */}
          <button
            onClick={onOpenTurnaround}
            className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 transition-colors text-slate-950 font-bold px-3 py-1.5 rounded-lg shadow-sm"
            title="Turnaround Plan for Worst Revenue Return Products"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-900 fill-amber-900" />
            <span>Turnaround Worst Products</span>
          </button>

          {/* Export JSON Button */}
          <button
            onClick={handleDownloadJSON}
            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 transition-colors text-white font-medium px-2.5 py-1.5 rounded-lg border border-white/15"
            title="Download Clean JSON Data"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-1.5 scrollbar-none" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#002C6C] shadow-sm'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0066A1]' : 'text-blue-200'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-blue-100 text-[#002C6C]' : 'bg-blue-900/60 text-blue-200'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
