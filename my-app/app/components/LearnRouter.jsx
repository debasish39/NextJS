"use client";

import React from "react";
import { useRouter } from "next/navigation";
import styles from '../css/LearnCSSModule.module.css'
export default function LearnRouter() {
  const router = useRouter();
console.log(router);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className={`text-2xl font-bold ${styles['css-module-color']} mb-4 `}>
          🙏 Thanks God!
        </h1>

        <p className="text-gray-600 mb-6">
          Welcome to the <span className="font-semibold">LearnRouter</span> page.
          Click the button below to navigate.
        </p>

        <button
          onClick={() => router.push("/admin/dashboard")}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg
                     hover:bg-blue-700 transition duration-300 ease-in-out
                     focus:utline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
        >
          Go to Dashboard 🚀
        </button>
      </div>
    </div>
  );
}
