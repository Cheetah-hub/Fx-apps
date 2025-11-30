import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, History } from 'lucide-react';
import InputForm from './components/InputForm';
import ResultsView from './components/ResultsView';
import HistoryView from './components/HistoryView';
import { UserProfile, AnalysisResult, AppStep, SavedResult } from './types';
import { analyzeProfile } from './services/geminiService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.WELCOME);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedResult[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('lifePathHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history helper
  const saveToHistory = (profile: UserProfile, analysis: AnalysisResult) => {
    const newEntry: SavedResult = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      profile,
      result: analysis
    };
    
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('lifePathHistory', JSON.stringify(updatedHistory));
  };

  const deleteFromHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    if (window.confirm('确定要删除这条记录吗？')) {
      const updatedHistory = history.filter(item => item.id !== id);
      setHistory(updatedHistory);
      localStorage.setItem('lifePathHistory', JSON.stringify(updatedHistory));
    }
  };

  const handleStart = () => {
    setCurrentStep(AppStep.INPUT_DETAILS);
  };

  const handleFormSubmit = async (data: UserProfile) => {
    setCurrentStep(AppStep.ANALYZING);
    setError(null);
    try {
      const analysis = await analyzeProfile(data);
      setResult(analysis);
      
      // Auto save on success
      saveToHistory(data, analysis);
      
      setCurrentStep(AppStep.RESULTS);
    } catch (err) {
      console.error(err);
      setError("连接 AI 时出现问题。请稍后再试。");
      setCurrentStep(AppStep.INPUT_DETAILS);
    }
  };

  const handleReset = () => {
    setResult(null);
    setCurrentStep(AppStep.WELCOME);
  };

  const handleViewHistory = () => {
    setCurrentStep(AppStep.HISTORY);
  };

  const handleSelectHistoryItem = (saved: SavedResult) => {
    setResult(saved.result);
    // Optional: Pre-fill form data if we wanted to edit, but for now just show result
    setCurrentStep(AppStep.RESULTS);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      
      {/* Navbar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={handleReset}>
              <div className="bg-indigo-600 p-1.5 rounded-lg mr-2">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">LifePath<span className="text-indigo-600">AI</span></span>
            </div>
            
            <div className="flex items-center space-x-4">
              {currentStep !== AppStep.HISTORY && (
                <button 
                  onClick={handleViewHistory}
                  className="flex items-center text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors"
                >
                  <History className="w-4 h-4 mr-1.5" />
                  历史记录
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-80px)] flex flex-col items-center justify-center">
        
        {/* Step: Welcome */}
        {currentStep === AppStep.WELCOME && (
          <div className="text-center max-w-3xl animate-fade-in">
            <div className="inline-flex items-center justify-center p-3 bg-indigo-50 rounded-full mb-8">
               <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              感到迷茫？<br/> 让我们找到您的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">人生方向。</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              LifePath AI 分析您的兴趣、价值观和天赋，为您揭示最适合您的职业道路和生活方向。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleStart}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold px-10 py-4 rounded-full shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 transition-all transform hover:-translate-y-1"
              >
                开始探索
              </button>
              {history.length > 0 && (
                <button 
                  onClick={handleViewHistory}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-lg font-semibold px-10 py-4 rounded-full shadow-sm hover:shadow-md transition-all"
                >
                  查看历史 ({history.length})
                </button>
              )}
            </div>
            <p className="mt-6 text-sm text-slate-400">仅需约 2 分钟 • 结果自动保存</p>
          </div>
        )}

        {/* Step: Input Form */}
        {currentStep === AppStep.INPUT_DETAILS && (
          <div className="w-full">
            {error && (
              <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
                <span>{error}</span>
              </div>
            )}
            <InputForm onSubmit={handleFormSubmit} />
          </div>
        )}

        {/* Step: Analyzing (Loading) */}
        {currentStep === AppStep.ANALYZING && (
          <div className="text-center">
             <div className="relative w-24 h-24 mx-auto mb-8">
               <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
               <Compass className="absolute inset-0 m-auto w-8 h-8 text-indigo-600 animate-pulse" />
             </div>
             <h2 className="text-2xl font-bold text-slate-900 mb-2">正在分析您的个人档案...</h2>
             <p className="text-slate-500 animate-pulse">正在连接您的天赋与热情。</p>
          </div>
        )}

        {/* Step: Results */}
        {currentStep === AppStep.RESULTS && result && (
          <ResultsView result={result} onReset={handleReset} />
        )}

        {/* Step: History */}
        {currentStep === AppStep.HISTORY && (
          <HistoryView 
            history={history} 
            onSelectResult={handleSelectHistoryItem} 
            onDeleteResult={deleteFromHistory}
            onBack={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} LifePath AI. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;