// 인증 코드 목록 (실제 운영 시 환경변수로 관리)
export const AUTH_CODES = [
  "AICE2024A", "AICE2024B", "AICE2024C", "AICE2024D", "AICE2024E",
  "BIGDATA01", "BIGDATA02", "BIGDATA03", "BIGDATA04", "BIGDATA05",
  "EXAM1234A", "EXAM1234B", "EXAM1234C", "EXAM1234D", "EXAM1234E",
  "TEST5678A", "TEST5678B", "TEST5678C", "TEST5678D", "TEST5678E",
];

// 모의고사 데이터
export const EXAMS = [
  {
    id: 1,
    title: "AICE Associate 1회차",
    description: "기초 데이터 분석 및 시각화",
    colabUrl: "https://colab.research.google.com/drive/example1",
    csvUrl: "https://raw.githubusercontent.com/example/data/main/exam1.csv",
    formUrl: "https://forms.gle/example1",
  },
  {
    id: 2,
    title: "AICE Associate 2회차",
    description: "머신러닝 기초 모델 구현",
    colabUrl: "https://colab.research.google.com/drive/example2",
    csvUrl: "https://raw.githubusercontent.com/example/data/main/exam2.csv",
    formUrl: "https://forms.gle/example2",
  },
  {
    id: 3,
    title: "빅데이터 분석기사 1회차",
    description: "데이터 전처리 및 EDA",
    colabUrl: "https://colab.research.google.com/drive/example3",
    csvUrl: "https://raw.githubusercontent.com/example/data/main/exam3.csv",
    formUrl: "https://forms.gle/example3",
  },
  {
    id: 4,
    title: "빅데이터 분석기사 2회차",
    description: "분류/회귀 모델 실습",
    colabUrl: "https://colab.research.google.com/drive/example4",
    csvUrl: "https://raw.githubusercontent.com/example/data/main/exam4.csv",
    formUrl: "https://forms.gle/example4",
  },
];

// 인증 코드 검증 함수
export function validateAuthCode(code: string): boolean {
  const normalizedCode = code.trim().toUpperCase();
  return AUTH_CODES.some(
    (authCode) => authCode.toUpperCase() === normalizedCode
  );
}
