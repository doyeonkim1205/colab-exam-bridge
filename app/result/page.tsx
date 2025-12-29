"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { EXAMS } from "@/lib/config";

export default function ResultPage() {
  const router = useRouter();
  const [currentExam, setCurrentExam] = useState(EXAMS[0]);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    const isAuth = sessionStorage.getItem("authenticated");
    if (isAuth !== "true") {
      router.push("/");
      return;
    }

    const examId = sessionStorage.getItem("currentExamId");
    if (examId) {
      const exam = EXAMS.find((e) => e.id === Number(examId));
      if (exam) setCurrentExam(exam);
    }
  }, [router]);

  const handleSubmit = () => {
    window.open(currentExam.formUrl, "_blank");
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">실습 완료</h1>
          <p className="text-white/80">{currentExam.title}</p>
        </div>

        {/* 메인 카드 */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* 완료 아이콘 */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800">수고하셨습니다!</h2>
            <p className="text-gray-500 mt-1">아래에서 답안 제출 및 정답 확인을 할 수 있습니다</p>
          </div>

          {/* 제출 버튼 */}
          <div className="space-y-4 mb-8">
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-blue-600 hover:to-purple-700 transition flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              구글 폼으로 답안 제출하기
            </button>

            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="w-full bg-gray-100 text-gray-700 py-4 px-6 rounded-xl font-medium text-lg hover:bg-gray-200 transition flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {showAnswers ? "정답/해설 숨기기" : "정답/해설 보기"}
            </button>
          </div>

          {/* 정답/해설 영역 */}
          {showAnswers && (
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4">정답 및 해설</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="p-4 bg-white rounded-lg border">
                  <p className="font-medium text-gray-800">문제 1</p>
                  <p className="text-green-600 font-medium mt-1">정답: ③</p>
                  <p className="mt-2">해설: pandas의 read_csv() 함수를 사용하여 CSV 파일을 읽어올 수 있습니다.</p>
                </div>
                <div className="p-4 bg-white rounded-lg border">
                  <p className="font-medium text-gray-800">문제 2</p>
                  <p className="text-green-600 font-medium mt-1">정답: ②</p>
                  <p className="mt-2">해설: DataFrame의 head() 메서드는 기본적으로 상위 5개 행을 반환합니다.</p>
                </div>
                <p className="text-gray-400 text-center py-4">
                  (실제 운영 시 전체 정답/해설이 표시됩니다)
                </p>
              </div>
            </div>
          )}

          {/* 네비게이션 */}
          <div className="flex gap-4">
            <button
              onClick={() => router.push("/exams")}
              className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              다른 모의고사 풀기
            </button>
          </div>
        </div>

        {/* 로그아웃 */}
        <div className="text-center mt-6">
          <button
            onClick={() => {
              sessionStorage.clear();
              router.push("/");
            }}
            className="text-white/70 hover:text-white text-sm underline"
          >
            처음으로 돌아가기
          </button>
        </div>
      </div>
    </main>
  );
}
