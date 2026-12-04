'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Mail, Phone, MapPin, Star, ChevronRight, Bot, Search, Sparkles, MessageSquare, BadgeCheck } from 'lucide-react'
import { candidates, type Candidate, type Stage } from '@/lib/candidates'

const stages: Stage[] = ['Sourced', 'Applied', 'Screening', 'Interview', 'Shortlisted', 'Hired']

const stageColors: Record<Stage, string> = {
  Sourced: 'border-slate-300 bg-slate-50',
  Applied: 'border-blue-200 bg-blue-50',
  Screening: 'border-violet-200 bg-violet-50',
  Interview: 'border-amber-200 bg-amber-50',
  Shortlisted: 'border-orange-200 bg-orange-50',
  Hired: 'border-emerald-200 bg-emerald-50',
}

const stageHeaderColors: Record<Stage, string> = {
  Sourced: 'text-slate-600',
  Applied: 'text-blue-700',
  Screening: 'text-violet-700',
  Interview: 'text-amber-700',
  Shortlisted: 'text-orange-700',
  Hired: 'text-emerald-700',
}

function matchColor(score: number) {
  if (score >= 90) return 'text-emerald-600 bg-emerald-50'
  if (score >= 80) return 'text-blue-600 bg-blue-50'
  return 'text-slate-600 bg-slate-100'
}

// LinkedIn HA: preset natural-language query chips
const aiQueryChips = [
  'Python + open to relocation',
  'React, 5+ years, remote only',
  'High intent, not yet contacted',
  'Top match score, Chicago',
]

export default function PipelinePage() {
  const [selected, setSelected] = useState<Candidate | null>(null)
  const [aiQuery, setAiQuery] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [asking, setAsking] = useState(false)

  // LinkedIn HA: "Ask AI" natural language handler (simulated)
  function handleAsk(query: string) {
    const q = query || aiQuery
    if (!q.trim()) return
    setAiQuery(q)
    setAsking(true)
    setAiAnswer('')
    setTimeout(() => {
      setAiAnswer(
        `Found 3 candidates matching "${q}": Sarah Chen (94%), James Park (88%), and Elena Vasquez (96%). ` +
        `All have verified profiles. Sarah and Elena show high intent signals. Recommended next step: send AI outreach to all 3.`
      )
      setAsking(false)
    }, 900)
  }

  return (
    <>
      <Header title="Pipeline" />
      <main className="flex-1 p-6 space-y-4">

        {/* LinkedIn HA Feature: Ask AI natural-language filter bar */}
        <div className="card p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-violet-500" />
            <span className="text-sm font-semibold text-slate-700">Ask AI to filter your pipeline</span>
            <span className="badge bg-violet-50 text-violet-600">LinkedIn HA</span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-violet-400/30 focus-within:border-violet-400 bg-white">
              <Search size={14} className="text-slate-400 shrink-0" />
              <input
                type="text"
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAsk('')}
                placeholder='e.g. "Show me React devs open to relocation with 5+ years experience"'
                className="flex-1 text-sm outline-none text-slate-700 placeholder:text-slate-400"
              />
            </div>
            <button
              onClick={() => handleAsk('')}
              className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Ask
            </button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400">Try:</span>
            {aiQueryChips.map(chip => (
              <button
                key={chip}
                onClick={() => handleAsk(chip)}
                className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-violet-50 hover:text-violet-700 text-slate-600 rounded-full transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
          {(asking || aiAnswer) && (
            <div className="p-3 bg-violet-50 rounded-xl border border-violet-100">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Bot size={13} className="text-violet-600" />
                <span className="text-xs font-semibold text-violet-700">AI Result</span>
              </div>
              {asking
                ? <p className="text-xs text-slate-500 animate-pulse">Searching pipeline…</p>
                : <p className="text-xs text-slate-700">{aiAnswer}</p>
              }
            </div>
          )}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <select className="text-sm border border-slate-200 bg-white rounded-lg px-3 py-1.5 text-slate-600 outline-none">
            <option>All Roles</option>
            <option>Senior React Developer</option>
            <option>Product Manager</option>
            <option>UX Designer</option>
            <option>Data Analyst</option>
          </select>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Bot size={13} className="text-blue-500" />
            AI is actively sourcing candidates
          </div>
        </div>

        {/* Kanban Pipeline */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {stages.map(stage => {
            const cols = candidates.filter(c => c.stage === stage)
            return (
              <div key={stage} className="shrink-0 w-52">
                <div className="flex items-center justify-between mb-2 px-1">
                  <span className={`text-xs font-semibold ${stageHeaderColors[stage]}`}>{stage}</span>
                  <span className="text-xs text-slate-400">{cols.length}</span>
                </div>
                <div className="space-y-2">
                  {cols.map(c => (
                    <div
                      key={c.id}
                      onClick={() => setSelected(c)}
                      className={`p-3 rounded-xl border cursor-pointer hover:shadow-sm transition-shadow ${stageColors[stage]}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="relative">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                            {c.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          {/* LinkedIn HA: verified badge */}
                          {c.verified && (
                            <BadgeCheck size={12} className="absolute -bottom-0.5 -right-0.5 text-blue-500 fill-white bg-white rounded-full" />
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {/* LinkedIn HA: high-intent indicator */}
                          {c.highIntent && (
                            <span className="text-xs bg-emerald-100 text-emerald-600 px-1 rounded font-semibold">↑</span>
                          )}
                          <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${matchColor(c.match)}`}>
                            {c.match}%
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-medium text-slate-800 mt-1.5">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.role.split(' ').slice(0, 2).join(' ')}</p>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {c.skills.slice(0, 2).map(s => (
                          <span key={s} className="text-xs bg-white/70 text-slate-600 px-1.5 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      {/* Pipeline Candidate Detail Panel */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end" onClick={() => setSelected(null)}>
          <div className="w-[420px] bg-white h-full shadow-2xl overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-100 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-lg font-bold">
                    {selected.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  {selected.verified && (
                    <BadgeCheck size={16} className="absolute -bottom-1 -right-1 text-blue-500 bg-white rounded-full" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{selected.name}</h3>
                    {selected.highIntent && (
                      <span className="badge bg-emerald-100 text-emerald-700">High Intent</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{selected.role}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl mt-1">✕</button>
            </div>

            <div className="p-5 space-y-5">
              {/* Match Score */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-xs text-slate-500 mb-1">AI Match Score</p>
                  <p className="text-3xl font-bold text-slate-900">{selected.match}%</p>
                </div>
                <div className="text-right">
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={14} className={i <= Math.round(selected.match / 20) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />
                    ))}
                  </div>
                  <span className={`badge ${matchColor(selected.match)}`}>
                    {selected.match >= 90 ? 'Excellent' : selected.match >= 80 ? 'Strong' : 'Good'}
                  </span>
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</h4>
                <div className="flex items-center gap-2 text-sm text-slate-700"><Mail size={14} className="text-slate-400" />{selected.email}</div>
                <div className="flex items-center gap-2 text-sm text-slate-700"><MapPin size={14} className="text-slate-400" />{selected.location}</div>
                <div className="flex items-center gap-2 text-sm text-slate-700"><Phone size={14} className="text-slate-400" />Source: {selected.source}</div>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map(s => (
                    <span key={s} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium">{s}</span>
                  ))}
                </div>
              </div>

              {/* AI Note */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Assessment</h4>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Bot size={13} className="text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">AI Recruiter Note</span>
                  </div>
                  <p className="text-sm text-slate-700">{selected.aiNote}</p>
                </div>
              </div>

              {/* LinkedIn HA Feature: AI Conversation Starters */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare size={11} /> AI Conversation Starters
                </h4>
                <div className="space-y-2">
                  {selected.conversationStarters.map((s, i) => (
                    <div key={i} className="flex gap-2 p-2.5 bg-violet-50 rounded-lg border border-violet-100">
                      <Sparkles size={12} className="text-violet-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-700 leading-snug">{s}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Bot size={10} /> AI-generated from candidate&apos;s public profile & activity
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
                  Schedule AI Interview <ChevronRight size={14} />
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-slate-200 text-slate-700 text-sm rounded-xl hover:bg-slate-50 transition-colors">
                  <Mail size={14} /> Send Outreach Email
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
