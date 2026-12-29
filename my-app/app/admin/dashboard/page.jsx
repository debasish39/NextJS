import React from 'react'

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <section className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">
          Thanks God for the Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Air */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for Air
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for the air we breathe, sustaining every moment of life with each breath.
            </p>
          </div>

          {/* Water */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for Water
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for water, which nourishes our bodies, grows our food, and renews life.
            </p>
          </div>

          {/* Earth */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for Earth
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for the land that supports us and provides food, shelter, and stability.
            </p>
          </div>

          {/* Sun */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for the Sun
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for sunlight, bringing warmth, energy, and the rhythm of days and seasons.
            </p>
          </div>

          {/* Nature Balance */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for Balance
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for the balance of nature that allows ecosystems and humanity to coexist.
            </p>
          </div>

          {/* Human Needs */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">
              Gratitude for Life’s Needs
            </h2>
            <p className="text-slate-600 text-sm">
              Thankful for all essentials that support human life—health, time, strength, and purpose.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
