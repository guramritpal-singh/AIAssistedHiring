'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Star, CheckCircle, AlertCircle, Bot, Calendar, Mail, Trophy, BadgeCheck, Flame, PieChart } from 'lucide-react'

interface ShortlistedCandidate {
  id: number
  rank: number
  name: string
  role: string
  location: string
  match: number
  interviewScore: number
  technicalScore: number
  culturalScore: number
  communicationScore: number
  source: string
  highlights: string[]
  concerns: string[]
  aiVerdict: string
  availability: string
  salary: string
  // LinkedIn HA: verified & high-intent signals
  verified: boolean
  highIntent: boolean
  // LinkedIn HA: "why AI recommends" reason pill
  whyRecommended: string
}

const shortlisted: ShortlistedCandidate[] = [
  {
    id: 1, rank: 1, name: 'Elena Vasquez', role: 'Data Analyst', location: 'Remote',
    match: 96, interviewScore: 94, technicalScore: 96, culturalScore: 92, communicationScore: 95,
    source: 'Indeed', availability: 'Available in 2 weeks', salary: '$88k',
    highlights: ['Perfect domain expertise', '5 years SaaS metrics', 'Python + SQL mastery', 'Excellent culture add'],
    concerns: [],
    aiVerdict: 'Strongest candidate across all dimensions. Immediate hire recommended.',
    verified: true, highIntent: true,
    whyRecommended: 'Built churn model saving $400k ARR at last role',
  },
  {
    id: 2, rank: 2, name: 'Sarah Chen', role: 'Senior React Developer', location: 'New York, NY',
    match: 94, interviewScore: 91, technicalScore: 95, culturalScore: 90, communicationScore: 88,
    source: 'LinkedIn', availability: 'Available in 4 weeks', salary: '$148k',
    highlights: ['Ex-Meta engineer', 'TypeScript expert', 'Strong system design'],
    concerns: ['Limited Node.js production use'],
    aiVerdict: 'Top React developer in pipeline. Technical depth is outstanding. Minor backend gap is trainable.',
    verified: true, highIntent: true,
    whyRecommended: 'Replied within 2hrs · ex-Meta · 5yr TypeScript',
  },
  {
    id: 3, rank: 3, name: 'Priya Nair', role: 'Product Manager', location: 'Chicago, IL',
    match: 92, interviewScore: 88, technicalScore: 84, culturalScore: 94, communicationScore: 93,
    source: 'LinkedIn', availability: 'Available in 3 weeks', salary: '$118k',
    highlights: ['Built 0-to-1 product', 'Fintech background', 'Data-driven mindset'],
    concerns: ['No enterprise SaaS exposure'],
    aiVerdict: 'Strategic thinker with strong execution record. Culture fit is exceptional.',
    verified: false, highIntent: true,
    whyRecommended: 'Launched SMB payments product · mission-aligned',
  },
  {
    id: 4, rank: 4, name: 'James Park', role: 'Senior React Developer', location: 'Remote',
    match: 88, interviewScore: 85, technicalScore: 90, culturalScore: 82, communicationScore: 84,
    source: 'GitHub', availability: 'Available in 6 weeks', salary: '$135k',
    highlights: ['Open source contributor', 'Go + React combo', 'Fast problem-solver'],
    concerns: ['Remote only', '6-week notice period'],
    aiVerdict: 'Technically very strong. Timeline and remote preference are constraints to confirm.',
    verified: true, highIntent: false,
    whyRecommended: '1.2k star GitHub repo · full-stack depth',
  },
]

// LinkedIn HA Feature: Candidate pool diversity snapshot
const diversitySnapshot = {
  gender: [
    { label: 'Women', pct: 50, color: 'bg-violet-500' },
    { label: 'Men', pct: 50, color: 'bg-blue-400' },
  ],
  location: [
    { label: 'Remote', pct: 50, color: 'bg-emerald-500' },
    { label: 'On-site/Hybrid', pct: 50, color: 'bg-amber-400' },
  ],
  source: [
    { label: 'LinkedIn', pct: 50, color: 'bg-blue-600' },
    { label: 'GitHub', pct: 25, color: 'bg-slate-600' },
    { label: 'Indeed', pct: 25, color: 'bg-orange-500' },
  ],
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 90 ? 'bg-emerald-500' : value >= 80 ? 'bg-blue-500' : 'bg-amber-500'
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-600">
        <span>{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full">
        <div className={`h-1.5 rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

const rankColors = ['from-amber-400 to-yellow-300', 'from-slate-400 to-slate-300', 'from-orange-600 to-orange-400', 'from-blue-400 to-blue-300']
const rankBg = ['bg-amber-50 border-amber-200', 'bg-slate-50 border-slate-200', 'bg-orange-50 border-orange-200', 'bg-blue-50 border-blue-200']

export default function ShortlistPage() {
  const [selected, setSelected] = useState<ShortlistedCandidate | null>(null)

  return (
    <>
      <Header title="Shortlist" />
      <main className="flex-1 p-6 space-y-5">

        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-sm">
            {shortlisted.length} candidates across {new Set(shortlisted.map(c => c.role)).size} roles — ranked by AI composite score
          </p>
          <div className="flex items-center gap-1.5 text-xs text-blue-600">
            <Bot size={13} /> AI continuously re-ranks as new data arrives
          </div>
        </div>

        {/* LinkedIn HA Feature: Candidate Pool Diversity Snapshot */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-violet-100 rounded-lg">
              <PieChart size={13} className="text-violet-600" />
            </div>
            <h2 className="text-sm font-semibold text-slate-800">Candidate Pool Snapshot</h2>
            <span className="badge bg-violet-50 text-violet-600">Diversity Insight</span>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {Object.entries(diversitySnapshot).map(([key, slices]) => (
              <div key={key} className="space-y-2">
                <p className="text-xs font-medium text-slate-500 capitalize">{key}</p>
                <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                  {slices.map(s => (
                    <div key={s.label} className={`${s.color} h-full`} style={{ width: `${s.pct}%` }} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {slices.map(s => (
                    <div key={s.label} className="flex items-center gap-1 text-xs text-slate-600">
                      <span className={`w-2 h-2 rounded-full ${s.color}`} />
                      {s.label} {s.pct}%
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <Bot size={10} /> AI-screened consistently — same questions for every candidate, reducing unconscious bias
          </p>
        </div>

        {/* Candidate Cards */}
        <div className="space-y-3">
          {shortlisted.map(c => (
            <div
              key={c.id}
              onClick={() => setSelected(c)}
              className={`card cursor-pointer hover:shadow-md transition-shadow border ${rankBg[c.rank - 1]}`}
            >
              <div className="flex items-center gap-4">
                {/* Rank Badge */}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rankColors[c.rank - 1]} flex items-center justify-center shrink-0 shadow-sm`}>
                  {c.rank === 1 ? <Trophy size={18} className="text-white" /> : <span className="text-white font-bold text-sm">#{c.rank}</span>}
                </div>

                {/* Avatar + verified */}
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white font-bold">
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  {c.verified && (
                    <BadgeCheck size={14} className="absolute -bottom-1 -right-1 text-blue-500 bg-white rounded-full" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900">{c.name}</h3>
                    {c.rank === 1 && <span className="badge bg-amber-100 text-amber-700">Top Pick</span>}
                    {/* LinkedIn HA: high-intent flame badge */}
                    {c.highIntent && (
                      <span className="badge bg-orange-100 text-orange-600 flex items-center gap-1">
                        <Flame size={10} /> High Intent
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{c.role} · {c.location}</p>
                  {/* LinkedIn HA: "Why AI recommends" reason pill */}
                  <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                    <Bot size={10} /> {c.whyRecommended}
                  </p>
                </div>

                {/* Score Bars */}
                <div className="hidden lg:block w-48 space-y-2">
                  <ScoreBar label="Technical" value={c.technicalScore} />
                  <ScoreBar label="Cultural" value={c.culturalScore} />
                </div>

                {/* Match Score */}
                <div className="text-center w-20">
                  <div className="text-2xl font-bold text-slate-900">{c.match}%</div>
                  <div className="text-xs text-slate-400">AI Match</div>
                  <div className="flex justify-center mt-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={10} className={i <= Math.round(c.match/20) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 shrink-0">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors">
                    <Calendar size={12} /> Schedule
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 text-slate-600 text-xs rounded-lg hover:bg-white transition-colors">
                    <Mail size={12} /> Outreach
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100/60 text-xs text-slate-500">
                <span>⏰ {c.availability}</span>
                <span>💰 Expected: {c.salary}</span>
                <span className="text-slate-400">· Source: {c.source}</span>
                <span className="ml-auto text-slate-600 font-medium">Interview score: {c.interviewScore}/100</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Scorecard Detail Panel */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end" onClick={() => setSelected(null)}>
          <div className="w-[440px] bg-white h-full shadow-2xl overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-100">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{selected.name}</h3>
                    {selected.verified && <BadgeCheck size={16} className="text-blue-500" />}
                  </div>
                  <p className="text-sm text-slate-500">{selected.role}</p>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`badge bg-gradient-to-r ${rankColors[selected.rank-1]} text-white`}>Rank #{selected.rank}</span>
                <span className="badge bg-blue-50 text-blue-700">Match {selected.match}%</span>
                {selected.highIntent && (
                  <span className="badge bg-orange-100 text-orange-600 flex items-center gap-1">
                    <Flame size={10} /> High Intent
                  </span>
                )}
              </div>
            </div>

            <div className="p-5 space-y-5">
              {/* LinkedIn HA: "Why AI recommends" explanation */}
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Bot size={13} className="text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">Why AI recommends this candidate</span>
                </div>
                <p className="text-sm text-slate-700 font-medium">{selected.whyRecommended}</p>
              </div>

              {/* Score Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Scorecard</h4>
                <ScoreBar label="Technical Skills" value={selected.technicalScore} />
                <ScoreBar label="Cultural Fit" value={selected.culturalScore} />
                <ScoreBar label="Communication" value={selected.communicationScore} />
                <ScoreBar label="Interview Performance" value={selected.interviewScore} />
              </div>

              {/* Strengths */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Strengths</h4>
                {selected.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle size={14} className="text-emerald-500 shrink-0" />{h}
                  </div>
                ))}
              </div>

              {/* Concerns */}
              {selected.concerns.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Watch Points</h4>
                  {selected.concerns.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <AlertCircle size={14} className="text-amber-500 shrink-0" />{c}
                    </div>
                  ))}
                </div>
              )}

              {/* AI Verdict */}
              <div className="p-4 bg-gradient-to-br from-blue-50 to-violet-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-1.5 mb-2">
                  <Bot size={14} className="text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">AI Recommendation</span>
                </div>
                <p className="text-sm text-slate-700">{selected.aiVerdict}</p>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
                  <Calendar size={14} /> Schedule Meet &amp; Greet
                </button>
                <button className="w-full py-2.5 border border-slate-200 text-slate-700 text-sm rounded-xl hover:bg-slate-50 transition-colors">
                  Send Personalized Outreach
                </button>
                <button className="w-full py-2.5 border border-emerald-200 text-emerald-700 text-sm rounded-xl hover:bg-emerald-50 transition-colors">
                  Extend Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
