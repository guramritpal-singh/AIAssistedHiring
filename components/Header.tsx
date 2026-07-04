'use client'

import { Bell, Search, ChevronDown } from 'lucide-react'

export default function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
      <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 w-56">
          <Search size={14} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-slate-600 outline-none w-full placeholder:text-slate-400"
          />
        </div>
        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell size={18} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
        </button>
        {/* Avatar */}
        <button className="flex items-center gap-2 hover:bg-slate-100 rounded-lg px-2 py-1.5 transition-colors">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
            G
          </div>
          <span className="text-sm font-medium text-slate-700">Gurpreet</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </header>
  )
}
