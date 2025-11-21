import React, { useState, useEffect } from 'react';
import { StrategyCategory, QuizQuestion } from '../types';
import { QUIZ_DATA } from '../data';
import { HelpCircle, CheckCircle, XCircle, ChevronRight, RefreshCw } from 'lucide-react';

interface Props {
  category: StrategyCategory;
}

export const QuizSection: React.FC<Props> = ({ category }) => {
  const questions = QUIZ_DATA[category] || [];
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Reset quiz when category changes
  useEffect(() => {
    setActiveQuestionIdx(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setCompleted(false);
  }, [category]);

  const handleOptionSelect = (optionIdx: number) => {
    if (selectedOption !== null) return; // Prevent re-selection
    
    setSelectedOption(optionIdx);
    const correct = optionIdx === questions[activeQuestionIdx].correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (activeQuestionIdx < questions.length - 1) {
      setActiveQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRetry = () => {
    setActiveQuestionIdx(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setCompleted(false);
  };

  if (!questions.length) return null;

  const currentQuestion = questions[activeQuestionIdx];

  return (
    <div className="mt-12 bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden">
      <div className="bg-indigo-600 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white">
          <HelpCircle className="text-indigo-200" size={24} />
          <div>
            <h3 className="text-xl font-bold">{category} 핵심 퀴즈</h3>
            <p className="text-indigo-200 text-sm">학습한 내용을 확인해보세요 ({activeQuestionIdx + 1}/{questions.length})</p>
          </div>
        </div>
        <div className="bg-indigo-800/50 px-4 py-2 rounded-lg text-white font-mono font-bold">
          Score: {score}
        </div>
      </div>

      <div className="p-6 md:p-8">
        {!completed ? (
          <div className="max-w-3xl mx-auto">
            <h4 className="text-lg md:text-xl font-bold text-slate-800 mb-6 leading-snug">
              Q. {currentQuestion.question}
            </h4>

            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((option, idx) => {
                let buttonStyle = "border-slate-200 hover:bg-slate-50 hover:border-indigo-300";
                let icon = null;

                if (selectedOption !== null) {
                  if (idx === currentQuestion.correctAnswer) {
                    buttonStyle = "bg-green-50 border-green-500 text-green-800 font-medium ring-1 ring-green-500";
                    icon = <CheckCircle size={20} className="text-green-600" />;
                  } else if (idx === selectedOption) {
                    buttonStyle = "bg-red-50 border-red-300 text-red-800 ring-1 ring-red-200";
                    icon = <XCircle size={20} className="text-red-500" />;
                  } else {
                    buttonStyle = "border-slate-100 text-slate-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${buttonStyle}`}
                  >
                    <span className="flex-grow">{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Explanation Area */}
            {selectedOption !== null && (
              <div className="animate-fadeIn">
                <div className={`p-4 rounded-lg mb-6 ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-slate-100 text-slate-700'}`}>
                  <p className="font-bold mb-1 text-sm uppercase tracking-wider">
                    {isCorrect ? '정답입니다!' : '해설'}
                  </p>
                  <p className="text-sm md:text-base leading-relaxed">{currentQuestion.explanation}</p>
                </div>
                
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-md hover:shadow-lg"
                  >
                    {activeQuestionIdx < questions.length - 1 ? '다음 문제' : '결과 보기'}
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Completion Screen
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
              <CheckCircle size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">퀴즈 완료!</h3>
            <p className="text-slate-600 mb-8">
              총 {questions.length}문제 중 <span className="font-bold text-indigo-600 text-lg">{score}</span>문제를 맞추셨습니다.
            </p>
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-600 rounded-xl font-bold transition-all"
            >
              <RefreshCw size={18} />
              다시 풀기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};