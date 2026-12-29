import React from 'react'
import Link from 'next/link'

export default function AdminHeader() {
  return (
    <header className="w-full bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-wide">
            Admin Panel
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            href="/admin/dashboard"
            className="text-slate-300 hover:text-white transition"
          >
            Dashboard
          </Link>

          <Link
            href="/admin/profile"
            className="text-slate-300 hover:text-white transition"
          >
            Profile
          </Link>

          <Link
            href="/"
            className="rounded-md bg-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-600 transition"
          >
            Logout
          </Link>
        </nav>
      </div>
    </header>
  )
}
