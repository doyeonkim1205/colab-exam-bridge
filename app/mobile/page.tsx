"use client";

import { useState } from "react";

export default function MobilePage() {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== "undefined" ? window.location.origin : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("URL 복사에 실패했습니다. 직접 복사해주세요: " + currentUrl);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        {/* 아이콘 */}
        <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full mx-auto mb-6 flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        {/* 메시지 */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          PC에서 접속해주세요
        </h1>
        <p className="text-gray-600 mb-6">
          Google Colab 실습을 위해서는<br />
          <span className="font-medium text-gray-800">PC 또는 노트북</span>에서 접속이 필요합니다.
        </p>

        {/* URL 복사 */}
        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-500 mb-2">아래 URL을 PC에서 열어주세요</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={currentUrl || "https://your-site.vercel.app"}
              readOnly
              className="flex-1 bg-white px-3 py-2 rounded border text-sm text-gray-700"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded font-medium text-sm transition ${
                copied
                  ? "bg-green-500 text-white"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {copied ? "복사됨!" : "복사"}
            </button>
          </div>
        </div>

        {/* 안내 */}
        <div className="text-left bg-blue-50 rounded-lg p-4">
          <h3 className="font-medium text-blue-800 mb-2">왜 PC가 필요한가요?</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Google Colab은 PC 환경에 최적화되어 있습니다</li>
            <li>• 코드 작성과 실행이 PC에서 더 편리합니다</li>
            <li>• 데이터 분석 결과를 큰 화면에서 확인할 수 있습니다</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
