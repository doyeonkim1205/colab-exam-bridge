"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { EXAMS } from "@/lib/config";

export default function ExamsPage() {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const isAuth = sessionStorage.getItem("authenticated");
    if (isAuth !== "true") {
      router.push("/");
    }
  }, [router]);

  const handleCopyCSV = async (csvUrl: string, examId: number) => {
    const code = `import pandas as pd\ndf = pd.read_csv("${csvUrl}")\ndf.head()`;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(examId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      alert("복사에 실패했습니다.");
    }
  };

  const handleOpenColab = (colabUrl: string, examId: number) => {
    sessionStorage.setItem("currentExamId", String(examId));
    window.open(colabUrl, "_blank");
  };

  const handleGoToResult = (examId: number) => {
    sessionStorage.setItem("currentExamId", String(examId));
    router.push("/result");
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">모의고사 선택</h1>
          <p className="text-white/80">실습할 모의고사를 선택하세요</p>
        </div>

        {/* 모의고사 카드 */}
        <div className="grid gap-6 md:grid-cols-2">
          {EXAMS.map((exam) => (
            <div
              key={exam.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="p-6">
                {/* 제목 */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded mb-2">
                      {exam.id}회차
                    </span>
                    <h2 className="text-xl font-bold text-gray-800">{exam.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">{exam.description}</p>
                  </div>
                </div>

                {/* 데이터 복사 */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-500 mb-2">pandas로 데이터 로드하기</p>
                  <button
                    onClick={() => handleCopyCSV(exam.csvUrl, exam.id)}
                    className={`w-full py-2 px-3 rounded text-sm font-medium transition ${
                      copiedId === exam.id
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {copiedId === exam.id ? "코드 복사됨!" : "CSV 로드 코드 복사"}
                  </button>
                </div>

                {/* 버튼들 */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleOpenColab(exam.colabUrl, exam.id)}
                    className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 px-4 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-600 transition flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    Colab 열기
                  </button>
                  <button
                    onClick={() => handleGoToResult(exam.id)}
                    className="flex-1 bg-gray-800 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-900 transition"
                  >
                    제출/정답
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 로그아웃 */}
        <div className="text-center mt-8">
          <button
            onClick={() => {
              sessionStorage.clear();
              router.push("/");
            }}
            className="text-white/70 hover:text-white text-sm underline"
          >
            다른 코드로 인증하기
          </button>
        </div>
      </div>
    </main>
  );
}
