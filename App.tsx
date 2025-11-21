import React, { useState, useMemo } from 'react';
import { StrategyCategory, StrategyItem } from './types';
import { COMPARISON_DATA, STRATEGIES, REFERENCES_DATA } from './data';
import { ComparisonCard } from './components/ComparisonCard';
import { StrategyCard } from './components/StrategyCard';
import { QuizSection } from './components/QuizSection';
import { Search, BookOpen, LayoutGrid, Layers, Activity, ExternalLink } from 'lucide-react';

const CATEGORIES = Object.values(StrategyCategory);

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StrategyCategory>(StrategyCategory.PASTORAL);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStrategies = useMemo(() => {
    return STRATEGIES.filter(item => {
      const matchesCategory = item.category === activeCategory;
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.promptCode && item.promptCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.id.toString() === searchQuery;
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Stats for dashboard
  const totalStrategies = STRATEGIES.length;
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    STRATEGIES.forEach(s => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* Header / Hero Section */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-2 rounded-lg shadow-lg">
              <LayoutGrid size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                NextGen Ministry AI
              </h1>
              <p className="text-xs text-slate-500 font-medium">GPT-5.1 & Gemini 3.0 Guide</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#comparison" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">비교 분석</a>
            <a href="#strategies" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">전략 가이드 (200선)</a>
            <a href="#references" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">참고자료</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">

        {/* Intro Hero */}
        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            <span className="gradient-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              AI 목회 최적화
            </span>의 새로운 패러다임
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            GPT-5.1의 <span className="font-bold text-blue-700">운영 효율성</span>과 Gemini 3.0 Pro의 <span className="font-bold text-indigo-700">1M 컨텍스트</span>를 활용하여
            2026년 목회 계획, 설교, 행정을 혁신하십시오.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="text-2xl font-bold text-blue-600">{totalStrategies}+</div>
              <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Total Strategies</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
              <div className="text-2xl font-bold text-indigo-600">Thinking</div>
              <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Reasoning Model</div>
            </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-purple-200 transition-colors">
              <div className="text-2xl font-bold text-purple-600">1M</div>
              <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Context Window</div>
            </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-slate-300 transition-colors">
              <div className="text-2xl font-bold text-slate-600">2026</div>
              <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Vision Ready</div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section id="comparison" className="scroll-mt-24">
          <div className="flex items-center gap-2 mb-8">
             <Activity className="text-blue-600" size={24} />
             <h2 className="text-2xl font-bold text-slate-800">모델 아키텍처 비교</h2>
          </div>
         
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {COMPARISON_DATA.map((item, idx) => (
              <ComparisonCard key={idx} data={item} />
            ))}
          </div>
        </section>

        {/* Strategy Explorer Section */}
        <section id="strategies" className="scroll-mt-24 bg-slate-100/50 rounded-3xl p-6 md:p-10 border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
               <div className="flex items-center gap-2 mb-2">
                <Layers className="text-indigo-600" size={24} />
                <h2 className="text-2xl font-bold text-slate-800">전략 가이드 (Strategies)</h2>
              </div>
              <p className="text-slate-500">각 사역 분야에 최적화된 PE/CE 프롬프트 엔지니어링 가이드</p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="전략 검색 (키워드, #ID)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow shadow-sm"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar mb-6 border-b border-slate-200/60">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 flex items-center gap-2
                  ${activeCategory === cat 
                    ? 'bg-slate-900 text-white shadow-md transform scale-105' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
              >
                {activeCategory === cat && <BookOpen size={14} />}
                {cat}
                <span className={`ml-1 text-xs py-0.5 px-1.5 rounded-full ${activeCategory === cat ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-500'}`}>
                  {categoryCounts[cat] || 0}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {filteredStrategies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
              {filteredStrategies.map((item) => (
                <StrategyCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-slate-300" size={32} />
              </div>
              <h3 className="text-lg font-medium text-slate-900">검색 결과가 없습니다</h3>
              <p className="text-slate-500 mt-1">다른 키워드나 ID로 검색해보세요.</p>
            </div>
          )}

          {/* Quiz Section */}
          {filteredStrategies.length > 0 && (
            <QuizSection category={activeCategory} />
          )}

        </section>

        {/* References Section */}
        <section id="references" className="border-t border-slate-200 pt-16 pb-8">
          <div className="flex items-center gap-2 mb-6">
             <BookOpen className="text-slate-600" size={24} />
             <h2 className="text-2xl font-bold text-slate-800">참고 자료 (References)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REFERENCES_DATA.map((ref, idx) => (
              <a 
                key={idx} 
                href={ref.url} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {ref.title}
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">{ref.description}</p>
                </div>
                <ExternalLink size={18} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
              </a>
            ))}
          </div>
        </section>

      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2025 NextGen Ministry AI Guide. Based on GPT-5.1 & Gemini 3.0 Pro Documentation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;