import React from 'react';
import { SavedResult, AppStep } from '../types';
import { Trash2, ChevronRight, Calendar, User } from 'lucide-react';

interface HistoryViewProps {
  history: SavedResult[];
  onSelectResult: (saved: SavedResult) => void;
  onDeleteResult: (id: string, e: React.MouseEvent) => void;
  onBack: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onSelectResult, onDeleteResult, onBack }) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900">历史测评记录</h2>
        <button 
          onClick={onBack}
          className="text-slate-500 hover:text-indigo-600 font-medium px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          返回首页
        </button>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-xl font-medium text-slate-700 mb-2">暂无记录</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            您还没有进行过任何测评。开始一个新的测试，结果将自动保存在这里。
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {history.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelectResult(item)}
              className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer relative"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-sm text-slate-500 mb-2">
                    <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {formatDate(item.timestamp)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                    {item.profile.name || "未命名用户"} 的人生路径
                  </h3>
                  <p className="text-indigo-600 font-medium mb-3">
                    {item.result.personalityArchetype}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.result.suggestedCareers.slice(0, 2).map((career, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                        {career.title}
                      </span>
                    ))}
                    {item.result.suggestedCareers.length > 2 && (
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">...</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center pl-4">
                  <button
                    onClick={(e) => onDeleteResult(item.id, e)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors mr-2"
                    title="删除记录"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryView;