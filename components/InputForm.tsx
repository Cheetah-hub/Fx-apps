import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserProfile) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    ageRange: '25-34',
    interests: '',
    strengths: '',
    weaknesses: '',
    values: '',
    dreamWorkEnvironment: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    onSubmit(formData);
  };

  // Helper to render text areas with consistent styling
  const renderTextArea = (name: keyof UserProfile, label: string, placeholder: string, rows = 3) => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <textarea
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none bg-slate-50 text-slate-800 placeholder-slate-400"
      />
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2">
        <div 
          className="bg-indigo-600 h-2 transition-all duration-500 ease-in-out" 
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>

      <div className="p-8 md:p-12">
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">让我们从基本信息开始</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">怎么称呼您？</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="您的姓名（选填）"
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">年龄段</label>
              <select
                name="ageRange"
                value={formData.ageRange}
                onChange={handleChange}
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50"
              >
                <option value="18岁以下">18岁以下</option>
                <option value="18-24岁">18-24岁</option>
                <option value="25-34岁">25-34岁</option>
                <option value="35-44岁">35-44岁</option>
                <option value="45-54岁">45-54岁</option>
                <option value="55岁以上">55岁以上</option>
              </select>
            </div>

            {renderTextArea(
              'interests',
              '您喜欢做什么？',
              '列出您的爱好、平时爱看的内容，或者那些让您废寝忘食的活动（例如：烹饪、编程、历史、帮朋友解决问题……）'
            )}
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">您的超能力</h2>
            
            {renderTextArea(
              'strengths',
              '您天生擅长什么？',
              '人们经常称赞您或找您帮忙的事情。（例如：倾听、组织活动、快速心算、设计……）'
            )}

            {renderTextArea(
              'weaknesses',
              '您不喜欢或感到消耗的事情？',
              '您容易拖延或做完后感到疲惫的任务。（例如：公开演讲、处理复杂的表格、独自工作……）'
            )}
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">价值观与环境</h2>
            
            {renderTextArea(
              'values',
              '生活中对您最重要的是什么？',
              '例如：财务自由、创造力表达、帮助他人、稳定、冒险……'
            )}

            {renderTextArea(
              'dreamWorkEnvironment',
              '描述您理想的工作环境。',
              '例如：安静的家庭办公室、繁忙的创业公司、大自然户外、经常出差……'
            )}
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
          {step > 1 ? (
            <button
              onClick={prevStep}
              className="flex items-center text-slate-600 hover:text-indigo-600 font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> 上一步
            </button>
          ) : (
            <div></div> 
          )}

          {step < 3 ? (
            <button
              onClick={nextStep}
              className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              下一步 <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              揭示我的人生道路 <CheckCircle className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InputForm;