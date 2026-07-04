'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Mail, Phone, MapPin, Star, ChevronRight, Bot, Search, Sparkles, MessageSquare, BadgeCheck } from 'lucide-react'

type Stage = 'Sourced' | 'Applied' | 'Screening' | 'Interview' | 'Shortlisted' | 'Hired'

interface Candidate {
  id: number
  name: string
  role: string
  location: string
  match: number
  source: string
  stage: Stage
  email: string
  skills: string[]
  aiNote: string
  // LinkedIn HA: high-intent signal & verified badge
  highIntent?: boolean
  verified?: boolean
  // LinkedIn HA: AI conversation starters
  conversationStarters: string[]
}

const candidates: Candidate[] = [
  {
    id: 1, name: 'Sarah Chen', role: 'Senior React Developer', location: 'New York, NY',
    match: 94, source: 'LinkedIn', stage: 'Shortlisted', email: 'sarah@example.com',
    skills: ['React', 'TypeScript', 'Node.js'],
    aiNote: 'Strong TypeScript background, ex-Meta engineer. Excellent cultural fit.',
    highIntent: true, verified: true,
    conversationStarters: [
      'Ask about her work on the React performance project at Meta — she reduced TTI by 40%.',
      'She recently wrote a blog post on TypeScript generics — great conversation opener.',
      'She follows your CEO on LinkedIn — high brand affinity.',
    ],
  },
  {
    id: 2, name: 'James Park', role: 'Senior React Developer', location: 'Remote',
    match: 88, source: 'GitHub', stage: 'Interview', email: 'james@example.com',
    skills: ['React', 'Go', 'AWS'],
    aiNote: 'Open-source contributor, fast learner. Technical depth is exceptional.',
    highIntent: false, verified: true,
    conversationStarters: [
      'His open-source repo "react-perf-hooks" has 1.2k stars — ask what motivated it.',
      'He contributes to the Go standard library — shows breadth beyond frontend.',
      'Mention your remote-first culture; he has "remote only" on his profile.',
    ],
  },
  {
    id: 3, name: 'Priya Nair', role: 'Product Manager', location: 'Chicago, IL',
    match: 92, source: 'LinkedIn', stage: 'Shortlisted', email: 'priya@example.com',
    skills: ['Agile', 'B2B SaaS', 'SQL'],
    aiNote: 'Built 0-to-1 product at fintech startup. Strong analytical skills.',
    highIntent: true, verified: false,
    conversationStarters: [
      'She launched a payments product used by 50k SMBs — directly relevant to your space.',
      'She mentioned "looking for mission-driven work" in a recent post — lean into your vision.',
      'She went to U of Chicago Booth — there may be alumni in your network to reference.',
    ],
  },
  {
    id: 4, name: 'Marcus Johnson', role: 'UX Designer', location: 'Austin, TX',
    match: 81, source: 'Dribbble', stage: 'Screening', email: 'marcus@example.com',
    skills: ['Figma', 'User Research', 'Prototyping'],
    aiNote: 'Portfolio shows strong systems thinking. Mobile-first approach.',
    highIntent: false, verified: false,
    conversationStarters: [
      'His Dribbble case study on "Redesigning checkout flow" shows direct SaaS relevance.',
      'Ask about his experience conducting usability tests with 50+ participants.',
      'He listed "design leadership" as a career goal — discuss growth path early.',
    ],
  },
  {
    id: 5, name: 'Elena Vasquez', role: 'Data Analyst', location: 'Remote',
    match: 96, source: 'Indeed', stage: 'Hired', email: 'elena@example.com',
    skills: ['Python', 'SQL', 'Tableau'],
    aiNote: 'Perfect match — 5yrs experience, domain knowledge in SaaS metrics.',
    highIntent: true, verified: true,
    conversationStarters: [
      'She built a churn prediction model that saved her last company $400k ARR.',
      'Ask about her experience with dbt — it shows up in her GitHub commits.',
      'She applied within 4 hours of posting — very high intent signal.',
    ],
  },
  {
    id: 6, name: 'Tom Richards', role: 'Senior React Developer', location: 'San Francisco, CA',
    match: 79, source: 'LinkedIn', stage: 'Applied', email: 'tom@example.com',
    skills: ['React', 'Vue', 'CSS'],
    aiNote: 'Strong frontend skills but limited backend experience.',
    highIntent: false, verified: false,
    conversationStarters: [
      'His CSS animations work is exceptional — if UI polish matters, worth discussing.',
      'He contributed to Vue core for 2 years — deep framework knowledge.',
      'He viewed your job post 3 times — mild interest signal.',
    ],
  },
  {
    id: 7, name: 'Aisha Mohammed', role: 'Customer Success Manager', location: 'Remote',
    match: 85, source: 'LinkedIn', stage: 'Sourced', email: 'aisha@example.com',
    skills: ['SaaS', 'Salesforce', 'Communication'],
    aiNote: 'Proven track record of reducing churn at Series B startup.',
    highIntent: false, verified: false,
    conversationStarters: [
      'She reduced NRR churn from 8% to 3% in 18 months — ask how she did it.',
      'She speaks at CS conferences — shows thought leadership and passion.',
      'Mutual connection: she knows your Head of Sales from a previous company.',
    ],
  },
  {
    id: 8, name: 'David Kim', role: 'Product Manager', location: 'Chicago, IL',
    match: 77, source: 'Referral', stage: 'Screening', email: 'david@example.com',
    skills: ['Product Strategy', 'Analytics', 'Roadmap'],
    aiNote: 'Internal referral. Solid PM fundamentals, less enterprise experience.',
    highIntent: true, verified: false,
    conversationStarters: [
      'He was referred by your VP of Engineering — warm intro already established.',
      'He built a feature used by 200k DAU — ask about his decision framework.',
      'Highlight your stage (Series A) — he specifically mentioned wanting early-stage.',
    ],
  },
]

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
