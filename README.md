# Colab Exam Bridge

IT 자격증 수험서(AICE, 빅데이터 분석기사) 독자를 위한 Google Colab 기반 모의고사 브릿지 웹사이트

## 주요 기능

- 모바일 접속 시 PC 유도 안내
- 도서 인증 코드 검증
- 회차별 모의고사 선택
- Google Colab 노트북 연결
- CSV 데이터 URL 복사 (pandas 로드 코드)
- 구글 폼 답안 제출
- 정답/해설 확인

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Hosting**: Vercel

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

## 배포

Vercel에 자동 배포됩니다. `main` 브랜치에 푸시하면 자동으로 배포됩니다.

## 설정 변경

### 인증 코드 수정

`lib/config.ts` 파일의 `AUTH_CODES` 배열을 수정하세요.

### 모의고사 추가/수정

`lib/config.ts` 파일의 `EXAMS` 배열을 수정하세요.

```typescript
{
  id: 5,
  title: "새 모의고사 제목",
  description: "설명",
  colabUrl: "https://colab.research.google.com/...",
  csvUrl: "https://raw.githubusercontent.com/...",
  formUrl: "https://forms.gle/...",
}
```

## 라이선스

Private
