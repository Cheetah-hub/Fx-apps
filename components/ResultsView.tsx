import React from 'react';
import { AnalysisResult } from '../types';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { Award, Briefcase, Lightbulb, TrendingUp, Sparkles, Map } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ResultsViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ result, onReset }) => {
  return (
    <div className="w-full max-w-5xl mx-auto pb-12 animate-fade-in-up">
      
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide uppercase">
          个人档案已分析
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
          您的类型是 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{result.personalityArchetype}</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          {result.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        
        {/* Left Col: Radar Chart & Hidden Talent */}
        <div className="md:col-span-5 space-y-6">
          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-indigo-500" />
              能力雷达
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={result.skillRadar}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skills"
                    dataKey="value"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fill="#6366f1"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Hidden Talent Card */}
          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
            <h3 className="text-lg font-bold mb-3 flex items-center relative z-10">
              <Sparkles className="w-5 h-5 mr-2 text-yellow-300" />
              隐藏天赋
            </h3>
            <p className="relative z-10 font-medium text-purple-50 leading-relaxed">
              {result.hiddenTalent}
            </p>
          </div>
        </div>

        {/* Right Col: Career Suggestions */}
        <div className="md:col-span-7">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-100 h-full">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <Briefcase className="w-6 h-6 mr-3 text-indigo-500" />
              最佳职业匹配
            </h3>
            
            <div className="space-y-6">
              {result.suggestedCareers.map((career, index) => (
                <div key={index} className="group p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/50 transition-all duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">
                      {career.title}
                    </h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      career.matchScore >= 90 ? 'bg-green-100 text-green-700' : 
                      career.matchScore >= 80 ? 'bg-indigo-100 text-indigo-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      匹配度 {career.matchScore}%
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {career.reasoning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Action Plan */}
        <div className="md:col-span-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <Map className="w-6 h-6 mr-3 text-indigo-500" />
              您的行动指南（下一步）
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.actionPlan.map((step, index) => (
                <div key={index} className="flex items-start p-4 bg-slate-50 rounded-xl">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm mr-4">
                    {index + 1}
                  </div>
                  <p className="text-slate-700 font-medium pt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button
          onClick={onReset}
          className="text-slate-500 hover:text-indigo-600 font-medium transition-colors border-b border-transparent hover:border-indigo-600 pb-0.5"
        >
          重新开始测试
        </button>
      </div>
    </div>
  );
};

export default ResultsView;