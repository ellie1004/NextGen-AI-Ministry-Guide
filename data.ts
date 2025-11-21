import { StrategyCategory, ComparisonPoint, StrategyItem, QuizQuestion, ReferenceLink } from './types';

export const COMPARISON_DATA: ComparisonPoint[] = [
  {
    feature: "핵심 철학",
    gpt: "증분적 혁신 (운영 효율성 & 안정화)",
    gemini: "전략적 이탈 (구조적 혁신 & 에이전트)",
    icon: "Philosophy"
  },
  {
    feature: "아키텍처",
    gpt: "적응형 추론 (Adaptive Reasoning)",
    gemini: "Sparse MoE & 1M Context Window",
    icon: "Cpu"
  },
  {
    feature: "컨텍스트",
    gpt: "196K (Thinking) / 128K (Instant)",
    gemini: "1M (100만) 토큰 - 무제한에 가까움",
    icon: "Database"
  },
  {
    feature: "비용/속도 제어",
    gpt: "reasoning_effort (동적 토큰 할당)",
    gemini: "thinking_level (HIGH/LOW 구성)",
    icon: "Gauge"
  },
  {
    feature: "프롬프트 전략",
    gpt: "사고 제어 (Thinking Control)",
    gemini: "간결성/구조 강제 (Thought Signatures)",
    icon: "Command"
  }
];

export const STRATEGIES: StrategyItem[] = [
  // I. 목회기획 (1-40)
  {
    id: 1,
    category: StrategyCategory.PASTORAL,
    title: "Thinking 모델 강제",
    description: "복잡한 기획 업무를 위해 강제로 Thinking 모델을 호출합니다.",
    promptCode: "{시스템 명령어: model: gpt-5.1-thinking}",
    tags: ["PE", "Initialization"],
    modelFocus: "Thinking"
  },
  {
    id: 2,
    category: StrategyCategory.PASTORAL,
    title: "추론 노력 극대화",
    description: "비전 수립 등 깊은 사고가 필요한 경우 내부 토큰 사용을 최대화합니다.",
    promptCode: "{시스템 명령어: reasoning_effort: high}",
    tags: ["PE", "Optimization"],
    modelFocus: "Thinking"
  },
  {
    id: 3,
    category: StrategyCategory.PASTORAL,
    title: "신뢰성 강조 CoT 최소화",
    description: "비전과 예산의 신뢰성이 최우선일 때, 결과를 생성하기 전 충분히 깊이 추론하고 교차 검증합니다.",
    promptCode: "결과를 생성하기 전에 충분히 깊이 추론하고, 모든 사실을 교차 검증하십시오.",
    tags: ["PE", "Reliability"],
    modelFocus: "Thinking"
  },
  {
    id: 4,
    category: StrategyCategory.PASTORAL,
    title: "Take a Step Back",
    description: "올해의 핵심 성공 원칙 3가지를 먼저 추상화하여 도출한 뒤 계획을 수립합니다.",
    promptCode: "내년도 목회 기획을 시작하기 전에, 먼저 올해의 핵심 성공 원칙 3가지를 추상화하여 도출한 뒤, 그 원칙에 기반하여 계획의 방향을 설정하라.",
    tags: ["PE", "Abstracting"],
    modelFocus: "Any"
  },
  {
    id: 5,
    category: StrategyCategory.PASTORAL,
    title: "행동 편향 강제",
    description: "비생산적인 명확화 루프를 피하고 작업을 끝까지 완수하도록 강제합니다.",
    promptCode: "2026년 목회 계획 작업을 끝까지 완수할 때까지 행동을 극단적으로 편향하십시오.",
    tags: ["PE", "ActionBias"],
    modelFocus: "Any"
  },
  {
    id: 6,
    category: StrategyCategory.PASTORAL,
    title: "Output Structure 강제",
    description: "JSON 형식 출력을 강제하여 시스템 연동성을 높입니다.",
    promptCode: "최종 계획안은 반드시 <Plan_Schema>에 따른 JSON 형식으로 출력되어야 합니다. 부연 설명 금지.",
    tags: ["PE", "Formatting"],
    modelFocus: "Any"
  },
  {
    id: 7,
    category: StrategyCategory.PASTORAL,
    title: "메타프롬프팅 (자체 검토)",
    description: "비판적 검토자 페르소나를 사용하여 계획안의 문제점을 스스로 평가합니다.",
    promptCode: "생성된 계획안에 대해 [비판적 검토자] 페르소나를 사용하여, 재정 건전성 및 비전 일치도 측면에서 문제점을 평가하고 개선 사항을 제안하라.",
    tags: ["PE", "Review"],
    modelFocus: "Any"
  },
  {
    id: 8,
    category: StrategyCategory.PASTORAL,
    title: "Custom Tool 프리앰블",
    description: "도구 호출 전 행동 계획을 명확히 설명하여 신뢰성을 높입니다.",
    promptCode: "<PREAMBLE_THOUGHT> 태그 안에 다음 행동 계획을 간결하게 설명한 후 도구를 실행하라.",
    tags: ["PE", "Tools"],
    modelFocus: "Thinking"
  },
  {
    id: 16,
    category: StrategyCategory.PASTORAL,
    title: "협업 그룹 컨텍스트 명시",
    description: "주요 이해관계자(목회자, 장로, 재정부장)의 역할과 의견을 참조하여 통합 안을 생성합니다.",
    tags: ["CE", "Collaboration"],
    modelFocus: "Any"
  },
  {
    id: 22,
    category: StrategyCategory.PASTORAL,
    title: "Extended Caching",
    description: "지난 3년간의 목회 계획, 재정 데이터 등을 24시간 캐싱하여 비용을 절감합니다.",
    tags: ["CE", "CostSaving"],
    modelFocus: "RAG"
  },
  {
    id: 28,
    category: StrategyCategory.PASTORAL,
    title: "대규모 컨텍스트 구조화",
    description: "교단 헌법 등 방대한 문서를 로딩하고 핵심 인덱스를 배치하여 회상 성능을 극대화합니다.",
    tags: ["CE", "Context"],
    modelFocus: "Thinking"
  },

  // II. 설교기획 (41-80)
  {
    id: 41,
    category: StrategyCategory.SERMON,
    title: "Thinking 모델 강제 (52주)",
    description: "신학적 깊이를 요구하는 1년치 설교 기획에 사용합니다.",
    promptCode: "2026년 52주 설교 주제는 신학적 깊이를 요구하므로, Thinking 모델을 사용하라.",
    tags: ["PE", "DeepDive"],
    modelFocus: "Thinking"
  },
  {
    id: 42,
    category: StrategyCategory.SERMON,
    title: "CoT 최소화, 신뢰성 강제",
    description: "신학적 정확도가 최우선일 때, 환각(hallucination)을 줄이는 내부 추론을 지시합니다.",
    promptCode: "자체적인 알고리즘적 추론을 통해 논리적 결함을 점검하고 환각(hallucination)을 줄이도록 노력하라.",
    tags: ["PE", "Accuracy"],
    modelFocus: "Thinking"
  },
  {
    id: 43,
    category: StrategyCategory.SERMON,
    title: "Steerability/Tone 설정",
    description: "설교의 톤을 권위적이면서도 따뜻한 격려가 느껴지도록 조정합니다.",
    promptCode: "설교의 톤은 [권위적]이지만 [따뜻한 격려]가 느껴지도록 조정하고, 일관성을 유지하라.",
    tags: ["PE", "Tone"],
    modelFocus: "Any"
  },
  {
    id: 45,
    category: StrategyCategory.SERMON,
    title: "RAG Provenance 강제",
    description: "모든 신학적 주석의 출처를 명시하도록 강제합니다.",
    promptCode: "<Source_Citation> 태그 안에 반드시 출처를 명시해야 한다.",
    tags: ["PE", "Citation"],
    modelFocus: "RAG"
  },
  {
    id: 46,
    category: StrategyCategory.SERMON,
    title: "Take a Step Back (신학)",
    description: "성경 본문의 구속사적 핵심 원리를 먼저 도출한 뒤 해석합니다.",
    promptCode: "주어진 성경 본문 해석에 앞서, 한 발짝 물러서서 이 본문의 고수준의 '구속사적 핵심 원리'가 무엇인지 먼저 도출한 뒤 해석하라.",
    tags: ["PE", "Theology"],
    modelFocus: "Thinking"
  },
  {
    id: 49,
    category: StrategyCategory.SERMON,
    title: "Self-Correction (신학 검토)",
    description: "신학 검토관 페르소나를 사용하여 교리적 오류를 수정합니다.",
    promptCode: "설교 초안에 대해 [신학 검토관] 페르소나를 사용하여, 삼위일체론이나 기독론 등 교리적 일관성 측면에서 오류를 찾아 수정하라.",
    tags: ["PE", "Correction"],
    modelFocus: "Thinking"
  },
  {
    id: 55,
    category: StrategyCategory.SERMON,
    title: "NoT (시간적 추론)",
    description: "사건을 시간 순서대로 배열하여 내러티브 흐름을 구성합니다.",
    promptCode: "부활절에서 오순절까지의 사건을 시간 순서대로 배열한 '시간적으로 접지된 내러티브'를 생성하라.",
    tags: ["PE", "Narrative"],
    modelFocus: "Any"
  },
  {
    id: 57,
    category: StrategyCategory.SERMON,
    title: "다양성 유도 (Auto-CoT)",
    description: "본문에 대한 역사적, 비유적, 구속사적 등 3가지 해석 버전을 생성합니다.",
    promptCode: "주어진 본문에 대한 다양한 해석(역사적, 비유적, 구속사적)을 3가지 버전으로 생성하고, 그 중 가장 적합한 것을 선택하도록 유도하라.",
    tags: ["PE", "Diversity"],
    modelFocus: "Thinking"
  },
  {
    id: 61,
    category: StrategyCategory.SERMON,
    title: "Thinking 모델 설정 (심층)",
    description: "복잡한 성경 해석을 위해 Thinking 모델을 기본값으로 설정합니다.",
    tags: ["CE", "Setup"],
    modelFocus: "Thinking"
  },

  // III. 항존직/장례 (81-120)
  {
    id: 81,
    category: StrategyCategory.SPECIAL,
    title: "Thinking 모델 강제 (장례)",
    description: "장례 설교는 높은 공감과 신학적 신중함을 요구합니다.",
    promptCode: "장례 설교는 높은 수준의 공감과 신학적 신중함을 요구하므로, Thinking 모델을 사용하라.",
    tags: ["PE", "Empathy"],
    modelFocus: "Thinking"
  },
  {
    id: 83,
    category: StrategyCategory.SPECIAL,
    title: "Emotional Stimuli (장례)",
    description: "청중의 슬픔에 깊이 공감하는 감정적 프롬프트를 사용합니다.",
    promptCode: "[EmotionPrompt: 청중의 슬픔에 깊이 공감하고, 하나님의 위로를 전달하는 데 집중하라.]",
    tags: ["PE", "Emotion"],
    modelFocus: "Any"
  },
  {
    id: 86,
    category: StrategyCategory.SPECIAL,
    title: "RAG Provenance 강제 (직분)",
    description: "직분의 정의는 반드시 교단 헌법을 참조하도록 합니다.",
    promptCode: "[RAG 문서: 교단 헌법]을 참조하여 <Compliance_Source> 태그 안에 출처를 명시해야 한다.",
    tags: ["PE", "Compliance"],
    modelFocus: "RAG"
  },
  {
    id: 89,
    category: StrategyCategory.SPECIAL,
    title: "Persistent Memory 참조",
    description: "고인의 생전 비전과 공헌을 메모리에서 참조하여 존중하는 어조로 언급합니다.",
    promptCode: "고인의 생전 비전과 공헌은 [Persistent Memory: 고인 이력]을 참조하여 존중하는 어조로 언급하되, 사적인 내용은 제외하라.",
    tags: ["CE", "Memory"],
    modelFocus: "Any"
  },
  {
    id: 92,
    category: StrategyCategory.SPECIAL,
    title: "Output Length Control",
    description: "청중의 집중력을 고려하여 설교 분량을 엄격히 제한합니다.",
    promptCode: "<output_verbosity_spec>정확히 15분 분량의 1500단어 이내</output_verbosity_spec>로 작성하라.",
    tags: ["PE", "Constraint"],
    modelFocus: "Any"
  },
  {
    id: 93,
    category: StrategyCategory.SPECIAL,
    title: "Rephrase and Respond (RaR)",
    description: "모호한 질문을 명확히 재구성한 후 교단 헌법에 기반해 답변합니다.",
    promptCode: "항존직 임명 기준에 대한 모호한 질문(Query)이 있을 경우, <REPHRASE> 태그 안에 명확히 재구성한 후 답변하라.",
    tags: ["PE", "Clarity"],
    modelFocus: "Thinking"
  },
  {
    id: 95,
    category: StrategyCategory.SPECIAL,
    title: "행동 규칙 강제 (안전성)",
    description: "사생활에 대한 언급을 피하도록 엄격한 제약을 둡니다.",
    promptCode: "[Behavioral Constraint] 유가족의 종교적 배경이나 고인의 사생활에 대한 언급을 절대 피하도록 명시하라.",
    tags: ["PE", "Safety"],
    modelFocus: "Any"
  },

  // IV. 예산/결산 (121-160)
  {
    id: 121,
    category: StrategyCategory.FINANCE,
    title: "Thinking 모델 강제 (재정)",
    description: "재정 보고서는 수치적 정확성이 필수입니다.",
    promptCode: "재정 보고서 작성은 수치적 정확성과 복잡한 추론을 요구하므로, Thinking 모델을 사용하라.",
    tags: ["PE", "Math"],
    modelFocus: "Thinking"
  },
  {
    id: 122,
    category: StrategyCategory.FINANCE,
    title: "PoT/CoC 활용 강제",
    description: "모든 계산 과정은 코드로 수행하여 정확성을 보장합니다.",
    promptCode: "모든 계산 과정은 파이썬 코드를 생성하여 수행하고, 최종 결과와 함께 코드를 출력하라. (Code Interpreter)",
    tags: ["PE", "CodeInterpreter"],
    modelFocus: "Thinking"
  },
  {
    id: 125,
    category: StrategyCategory.FINANCE,
    title: "Output Structure (CFG)",
    description: "최종 표는 오직 지정된 스키마의 JSON으로만 출력합니다.",
    promptCode: "<CFG_SCHEMA: [FinancialReportSchema]> 형식의 JSON으로만 출력해야 한다.",
    tags: ["PE", "Schema"],
    modelFocus: "Any"
  },
  {
    id: 126,
    category: StrategyCategory.FINANCE,
    title: "Take a Step Back (예산)",
    description: "예산 편성 전 재정 사용 원칙과 윤리적 기준을 먼저 도출합니다.",
    promptCode: "내년도 예산 편성 시, 먼저 교회의 재정 사용 원칙과 핵심 윤리적 기준을 추상화하여 도출한 뒤 예산을 배정하라.",
    tags: ["PE", "Ethics"],
    modelFocus: "Any"
  },
  {
    id: 128,
    category: StrategyCategory.FINANCE,
    title: "DSL 활용",
    description: "재정적 명확성을 위해 고급 회계 DSL을 사용하여 작성합니다.",
    promptCode: "보고서 초안은 [Advanced Accounting DSL]을 사용하여 작성되어야 하며, 재정적 명확성을 극대화하라.",
    tags: ["PE", "DSL"],
    modelFocus: "Any"
  },
  {
    id: 131,
    category: StrategyCategory.FINANCE,
    title: "SCoT (Structured CoT)",
    description: "오류 디버깅을 위해 구조화된 추론 단계(시퀀스, 분기)를 생성합니다.",
    promptCode: "논리적이고 구조화된 추론 단계(<SCoT_STEPS>)를 생성하라.",
    tags: ["PE", "Debug"],
    modelFocus: "Thinking"
  },
  {
    id: 134,
    category: StrategyCategory.FINANCE,
    title: "Self-Refine (오류 수정)",
    description: "수치적 오류와 규정 불일치 항목을 스스로 식별하고 수정합니다.",
    promptCode: "생성된 예산 보고서에 대해 'Self-Refine' 피드백을 생성하여, 수치적 오류와 규정 불일치 항목을 식별하고 수정하라.",
    tags: ["PE", "Refinement"],
    modelFocus: "Thinking"
  },
  {
    id: 143,
    category: StrategyCategory.FINANCE,
    title: "Persistent Memory 활용",
    description: "고정된 회계 처리 원칙과 법적 규칙을 영구 메모리에 저장합니다.",
    tags: ["CE", "Consistency"],
    modelFocus: "Any"
  },

  // V. 교육/봉사 (161-200)
  {
    id: 161,
    category: StrategyCategory.EDUCATION,
    title: "Instant 모델 활용",
    description: "단순한 모임 일정 조정은 빠른 응답을 위해 Instant 모델을 사용합니다.",
    promptCode: "간단한 모임 일정 조정 요청은 낮은 지연 시간을 위해 Instant 모델을 사용하라.",
    tags: ["PE", "Latency"],
    modelFocus: "Instant"
  },
  {
    id: 162,
    category: StrategyCategory.EDUCATION,
    title: "추론 노력 None 설정",
    description: "간단한 안부 메시지는 추론 노력을 최소화합니다.",
    promptCode: "{시스템 명령어: reasoning_effort: none}",
    tags: ["PE", "Efficiency"],
    modelFocus: "Instant"
  },
  {
    id: 163,
    category: StrategyCategory.EDUCATION,
    title: "Steerability/Tone (챗봇)",
    description: "교제 챗봇의 톤을 공감과 격려 위주로 설정합니다.",
    promptCode: "교제 챗봇의 톤을 [Friendly]로 설정하고, [공감]과 [격려]를 우선시하여 응답하라.",
    tags: ["PE", "Persona"],
    modelFocus: "Any"
  },
  {
    id: 165,
    category: StrategyCategory.EDUCATION,
    title: "Output Structure (공고)",
    description: "모집 공고문은 지정된 JSON 스키마로만 출력합니다.",
    promptCode: "봉사자 모집 공고문은 오직 [RecruitmentSchema] 형식의 JSON으로만 출력해야 한다.",
    tags: ["PE", "Format"],
    modelFocus: "Any"
  },
  {
    id: 170,
    category: StrategyCategory.EDUCATION,
    title: "Long Context 활용",
    description: "긴 양육 교재를 한 번에 로딩하여 심층 해설을 제공합니다.",
    promptCode: "196K 토큰 컨텍스트 창에 로딩된 [3개월 양육 과정 교재 전문]을 기반으로 해설하라.",
    tags: ["CE", "LongContext"],
    modelFocus: "Any"
  },
  {
    id: 172,
    category: StrategyCategory.EDUCATION,
    title: "Emotion Prompting",
    description: "상대방의 감정에 깊이 공감하는 톤을 유지합니다.",
    promptCode: "[EmotionPrompt: 당신의 공감 능력을 극대화하여 위로와 격려를 전달하십시오.]",
    tags: ["PE", "Empathy"],
    modelFocus: "Any"
  },
  {
    id: 173,
    category: StrategyCategory.EDUCATION,
    title: "Steerability (간결성)",
    description: "소그룹 대화 요약은 핵심적인 5문장 이내로 간결하게 작성합니다.",
    promptCode: "소그룹 대화 요약은 <output_verbosity_spec>간결하고 핵심적인 5문장 이내</output_verbosity_spec>로 작성하라.",
    tags: ["PE", "Summary"],
    modelFocus: "Any"
  },
  {
    id: 179,
    category: StrategyCategory.EDUCATION,
    title: "Zero-Shot + Reasoning",
    description: "봉사자 모집 공고 문구를 간결하게 검토합니다.",
    promptCode: "(Instant 모델, reasoning_effort: minimal)",
    tags: ["PE", "Hybrid"],
    modelFocus: "Instant"
  }
];

export const QUIZ_DATA: Record<StrategyCategory, QuizQuestion[]> = {
  [StrategyCategory.PASTORAL]: [
    {
      id: 101,
      question: "GPT-5.1 환경에서 복잡한 기획 업무나 깊은 사고가 필요할 때 사용하는 시스템 명령어는?",
      options: ["model: gpt-5.1-instant", "reasoning_effort: high", "context: 1M", "mode: fast"],
      correctAnswer: 1,
      explanation: "'reasoning_effort: high'는 모델이 결과 생성 전 내부 추론(Thinking)에 더 많은 토큰을 할당하도록 지시합니다."
    },
    {
      id: 102,
      question: "비생산적인 명확화 루프를 피하고 작업을 끝까지 완수하도록 강제하는 PE 기법은?",
      options: ["Take a Step Back", "행동 편향(Bias for Action) 강제", "RAG Provenance", "CoT 최소화"],
      correctAnswer: 1,
      explanation: "행동 편향(Bias for Action)은 모델이 계속 질문만 하는 것을 방지하고, 현재 정보를 바탕으로 작업을 완수하도록 합니다."
    },
    {
      id: 103,
      question: "'Take a Step Back' 전략의 핵심 절차는?",
      options: ["즉시 답변 생성", "외부 검색 실행", "핵심 원칙 추상화 후 계획 수립", "데이터베이스 쿼리"],
      correctAnswer: 2,
      explanation: "세부 계획 전에 '핵심 원칙'이나 '상위 개념'을 먼저 도출(추상화)하게 하여 전체적인 방향성을 잃지 않게 합니다."
    }
  ],
  [StrategyCategory.SERMON]: [
    {
      id: 201,
      question: "1년치(52주) 설교 기획과 같이 신학적 깊이가 필요한 작업에 권장되는 모델 모드는?",
      options: ["Instant 모델", "Thinking 모델", "Text-to-Speech 모델", "Embedding 모델"],
      correctAnswer: 1,
      explanation: "장기적인 계획과 복잡한 신학적 연결성을 고려해야 하므로 깊은 추론이 가능한 Thinking 모델이 적합합니다."
    },
    {
      id: 202,
      question: "설교 작성 시 '환각(Hallucination)'을 줄이기 위해 신학적 정확도를 최우선으로 할 때 필요한 것은?",
      options: ["CoT 최소화 및 교차 검증", "창의성 극대화", "토큰 절약", "빠른 응답 속도"],
      correctAnswer: 0,
      explanation: "사실 관계가 중요한 경우, 모델이 스스로 논리적 결함을 점검하고 사실을 교차 검증하도록 지시해야 합니다."
    },
    {
      id: 203,
      question: "RAG Provenance 전략에서 강제하는 태그는?",
      options: ["<Creative_Mode>", "<Source_Citation>", "<Fast_Output>", "<No_Reference>"],
      correctAnswer: 1,
      explanation: "모든 신학적 주석이나 인용의 출처를 명확히 하기 위해 <Source_Citation> 태그 사용을 강제합니다."
    }
  ],
  [StrategyCategory.SPECIAL]: [
    {
      id: 301,
      question: "장례 설교에서 'EmotionPrompt'가 주로 강조하는 요소는?",
      options: ["엄격한 규율", "논리적 반박", "청중의 슬픔에 대한 공감과 위로", "역사적 사실 나열"],
      correctAnswer: 2,
      explanation: "장례식이라는 특수 상황에서는 정보 전달보다 유가족과 청중의 감정에 공감하고 위로하는 톤이 필수적입니다."
    },
    {
      id: 302,
      question: "청중의 집중력을 고려하여 설교 길이를 제어할 때 사용하는 태그는?",
      options: ["<output_verbosity_spec>", "<maximize_length>", "<infinite_scroll>", "<random_length>"],
      correctAnswer: 0,
      explanation: "<output_verbosity_spec> 태그를 사용하여 단어 수나 시간(예: 15분)을 명확히 제한합니다."
    },
    {
      id: 303,
      question: "직분의 정의나 책임에 대해 언급할 때 반드시 참조해야 하는 문서는?",
      options: ["인터넷 블로그", "교단 헌법 (RAG 문서)", "최신 뉴스", "개인의견"],
      correctAnswer: 1,
      explanation: "항존직의 정의는 공식적인 '교단 헌법'을 RAG(검색 증강 생성)로 참조하여 정확하게 기술해야 합니다."
    }
  ],
  [StrategyCategory.FINANCE]: [
    {
      id: 401,
      question: "재정 보고서 작성 시 계산의 정확성을 보장하기 위해 사용하는 도구는?",
      options: ["Code Interpreter (Python)", "DALL-E", "Text Completion", "Random Seed"],
      correctAnswer: 0,
      explanation: "언어 모델은 단순 연산에 약할 수 있으므로, Python 코드를 생성 및 실행하여 정확한 계산 결과를 얻어야 합니다."
    },
    {
      id: 402,
      question: "엄격한 JSON 형식 출력을 강제하여 시스템 파싱 오류를 줄이는 기법은?",
      options: ["CFG (Constrained Function Grammar)", "Free Text", "Poetry Mode", "Stream of Consciousness"],
      correctAnswer: 0,
      explanation: "CFG나 스키마 강제 기능을 사용하면 모델이 지정된 JSON 구조 외의 텍스트를 출력하지 않도록 제어할 수 있습니다."
    },
    {
      id: 403,
      question: "복잡한 예산 분석 과정에서 오류를 디버깅하기 위해 생성하는 구조는?",
      options: ["SCoT (Structured Chain-of-Thought)", "No-Thinking", "Direct Answer", "Visual Art"],
      correctAnswer: 0,
      explanation: "논리적 단계(시퀀스, 분기)를 구조화하여 추론 과정을 투명하게 보여줌으로써 오류 원인을 찾기 쉽게 합니다."
    }
  ],
  [StrategyCategory.EDUCATION]: [
    {
      id: 501,
      question: "간단한 모임 일정 조정과 같이 빠른 응답이 필요할 때 적합한 모델은?",
      options: ["Thinking 모델", "Instant 모델", "Video Generation 모델", "Reasoning High 모델"],
      correctAnswer: 1,
      explanation: "복잡한 추론이 필요 없고 지연 시간(Latency)을 최소화해야 하는 작업에는 Instant 모델이 효율적입니다."
    },
    {
      id: 502,
      question: "3개월치 양육 교재 전문과 같이 방대한 데이터를 한 번에 처리할 때 유용한 기능은?",
      options: ["Long Context (196K+)", "Short Term Memory", "Keyword Search", "Summarization only"],
      correctAnswer: 0,
      explanation: "Gemini 3.0 Pro 등 최신 모델의 대규모 컨텍스트 창을 활용하면 책 한 권 분량을 한 번에 로딩하여 분석할 수 있습니다."
    },
    {
      id: 503,
      question: "교제 챗봇의 페르소나 설정 시 'Steerability'를 통해 조정하는 것은?",
      options: ["응답 속도", "이미지 해상도", "톤(Tone)과 매너(Friendly, 공감 등)", "서버 위치"],
      correctAnswer: 2,
      explanation: "Steerability는 모델의 성격이나 말투를 조정하는 것으로, 교제 사역에서는 친근하고 공감하는 톤이 중요합니다."
    }
  ]
};

export const REFERENCES_DATA: ReferenceLink[] = [
  {
    title: "OpenAI Research",
    description: "GPT-5 / System Card & Safety Research",
    url: "https://openai.com/research"
  },
  {
    title: "Google DeepMind Gemini",
    description: "Gemini 1.5/Pro Technical Report & Capabilities",
    url: "https://deepmind.google/technologies/gemini/"
  },
  {
    title: "Google AI for Developers",
    description: "Build with Gemini API Documentation",
    url: "https://ai.google.dev/"
  },
  {
    title: "LangChain Concepts",
    description: "RAG & Agents Architecture Guide",
    url: "https://python.langchain.com/docs/concepts/"
  }
];