import React from 'react'
import Link from 'next/link'

export default function LearnLink() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-700">
      <div className="max-w-md w-full rounded-2xl bg-white shadow-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Thanks God for this LearnLink page
        </h1>

        <p className="text-gray-600 mb-6">
          Navigate to the admin dashboard to manage your application.
        </p>

        <Link
          href="/admin/dashboard"
          className="inline-block rounded-lg bg-slate-800 px-6 py-3 text-white font-medium transition hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          Go to Admin Dashboard
        </Link>
      </div>
    </main>
  )
}
