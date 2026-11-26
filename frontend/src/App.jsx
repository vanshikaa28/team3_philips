import React, { useState } from 'react';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import DataQualityTab from './components/DataQualityTab';
import DeviationAnalysisTab from './components/DeviationAnalysisTab';
import MarketRankingsTab from './components/MarketRankingsTab';
import StrategicCommentaryTab from './components/StrategicCommentaryTab';
import WhatIfSimulatorTab from './components/WhatIfSimulatorTab';
import ProductDeepDiveModal from './components/ProductDeepDiveModal';
import ProductTurnaroundModal from './components/ProductTurnaroundModal';
import FormulasCheatSheetModal from './components/FormulasCheatSheetModal';

import dashboardData from './data/dashboard_data.json';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPair, setSelectedPair] = useState(null);
  const [isTurnaroundOpen, setIsTurnaroundOpen] = useState(false);
  const [isFormulasOpen, setIsFormulasOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col selection:bg-blue-100 selection:text-[#002C6C]">
      {/* Executive Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        data={dashboardData} 
        onOpenTurnaround={() => setIsTurnaroundOpen(true)}
        onOpenFormulas={() => setIsFormulasOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {activeTab === 'overview' && (
          <OverviewTab 
            data={dashboardData} 
            setActiveTab={setActiveTab} 
            onOpenTurnaround={() => setIsTurnaroundOpen(true)}
            onOpenFormulas={() => setIsFormulasOpen(true)}
          />
        )}

        {activeTab === 'data-quality' && (
          <DataQualityTab 
            data={dashboardData} 
          />
        )}

        {activeTab === 'deviations' && (
          <DeviationAnalysisTab 
            data={dashboardData} 
            onSelectPair={(pair) => setSelectedPair(pair)} 
            onOpenTurnaround={() => setIsTurnaroundOpen(true)}
          />
        )}

        {activeTab === 'rankings' && (
          <MarketRankingsTab 
            data={dashboardData} 
            onSelectPair={(pair) => setSelectedPair(pair)} 
            onOpenTurnaround={() => setIsTurnaroundOpen(true)}
          />
        )}

        {activeTab === 'strategy' && (
          <StrategicCommentaryTab 
            data={dashboardData} 
            setActiveTab={setActiveTab} 
          />
        )}

        {activeTab === 'simulator' && (
          <WhatIfSimulatorTab 
            data={dashboardData} 
          />
        )}
      </main>

      {/* Product Deep-Dive Diagnostic Modal */}
      {selectedPair && (
        <ProductDeepDiveModal 
          pair={selectedPair} 
          onClose={() => setSelectedPair(null)} 
        />
      )}

      {/* Turnaround Playbook Dialogue Box for Worst Revenue Return Products */}
      <ProductTurnaroundModal
        playbook={dashboardData.worst_products_playbook}
        isOpen={isTurnaroundOpen}
        onClose={() => setIsTurnaroundOpen(false)}
      />

      {/* Complete Formulas Cheat-Sheet Dialogue Box */}
      <FormulasCheatSheetModal
        isOpen={isFormulasOpen}
        onClose={() => setIsFormulasOpen(false)}
      />

      {/* Compact Clean Footer */}
      <footer className="bg-white border-t border-slate-200 mt-6 py-3 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#002C6C]">PHILIPS</span>
            <span>•</span>
            <span>SpendSense AI • Business Deviation Analysis</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            <button 
              onClick={() => setIsFormulasOpen(true)}
              className="text-[#0066A1] hover:underline font-semibold"
            >
              📐 View All Formulas
            </button>
            <span>•</span>
            <span>Amounts in EUR</span>
            <span>•</span>
            <span>6 Markets</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
