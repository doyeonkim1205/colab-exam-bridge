"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { validateAuthCode } from "@/lib/config";

export default function AuthPage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // 모바일 체크
  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      router.push("/mobile");
    }
  }, [router]);

  // 이미 인증된 경우
  useEffect(() => {
    const isAuth = sessionStorage.getItem("authenticated");
    if (isAuth === "true") {
      router.push("/exams");
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      if (validateAuthCode(code)) {
        sessionStorage.setItem("authenticated", "true");
        router.push("/exams");
      } else {
        setError("유효하지 않은 인증 코드입니다. 도서에 있는 코드를 확인해주세요.");
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">모의고사 실습</h1>
          <p className="text-gray-500 mt-2">도서 인증 코드를 입력해주세요</p>
        </div>

        {/* 인증 폼 */}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="authCode" className="block text-sm font-medium text-gray-700 mb-2">
              인증 코드
            </label>
            <input
              type="text"
              id="authCode"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="예: AICE2024A"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-800 placeholder-gray-400"
              required
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !code.trim()}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                확인 중...
              </span>
            ) : (
              "인증하기"
            )}
          </button>
        </form>

        {/* 안내 */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <span className="font-medium">인증 코드는 어디서 찾나요?</span>
            <br />
            구매하신 도서의 첫 페이지 또는 QR코드 페이지에서 확인하실 수 있습니다.
          </p>
        </div>
      </div>
    </main>
  );
}
