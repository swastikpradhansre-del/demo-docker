import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold text-sky-400">PrimeClone</div>
          <nav className="hidden gap-4 text-sm text-slate-300 md:flex">
            <a className="hover:text-white">Home</a>
            <a className="hover:text-white">Movies</a>
            <a className="hover:text-white">Series</a>
            <a className="hover:text-white">Kids</a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <div className="hidden sm:block">
            <div className="flex items-center rounded-full bg-slate-900/90 ring-1 ring-slate-700 shadow-sm">
              <input
                aria-label="Search"
                className="w-64 rounded-l-full bg-transparent px-4 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="Search Prime"
              />
              <button className="rounded-r-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-400">
                Search
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-300">
            <button className="rounded-full border border-slate-700 px-4 py-2 hover:border-slate-500">Account</button>
            <button className="rounded-full bg-sky-500 px-4 py-2 text-white hover:bg-sky-400">Try Prime</button>
          </div>
        </div>
      </div>
    </header>
  )
}
