'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Mail, Phone, MapPin, Star, ChevronRight, Filter, Bot } from 'lucide-react'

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
}

const candidates: Candidate[] = [
  { id: 1, name: 'Sarah Chen', role: 'Senior React Developer', location: 'New York, NY', match: 94, source: 'LinkedIn', stage: 'Shortlisted', email: 'sarah@example.com', skills: ['React', 'TypeScript', 'Node.js'], aiNote: 'Strong TypeScript background, ex-Meta engineer. Excellent cultural fit.' },
  { id: 2, name: 'James Park', role: 'Senior React Developer', location: 'Remote', match: 88, source: 'GitHub', stage: 'Interview', email: 'james@example.com', skills: ['React', 'Go', 'AWS'], aiNote: 'Open-source contributor, fast learner. Technical depth is exceptional.' },
  { id: 3, name: 'Priya Nair', role: 'Product Manager', location: 'Chicago, IL', match: 92, source: 'LinkedIn', stage: 'Shortlisted', email: 'priya@example.com', skills: ['Agile', 'B2B SaaS', 'SQL'], aiNote: 'Built 0-to-1 product at fintech startup. Strong analytical skills.' },
  { id: 4, name: 'Marcus Johnson', role: 'UX Designer', location: 'Austin, TX', match: 81, source: 'Dribbble', stage: 'Screening', email: 'marcus@example.com', skills: ['Figma', 'User Research', 'Prototyping'], aiNote: 'Portfolio shows strong systems thinking. Mobile-first approach.' },
  { id: 5, name: 'Elena Vasquez', role: 'Data Analyst', location: 'Remote', match: 96, source: 'Indeed', stage: 'Hired', email: 'elena@example.com', skills: ['Python', 'SQL', 'Tableau'], aiNote: 'Perfect match — 5yrs experience, domain knowledge in SaaS metrics.' },
  { id: 6, name: 'Tom Richards', role: 'Senior React Developer', location: 'San Francisco, CA', match: 79, source: 'LinkedIn', stage: 'Applied', email: 'tom@example.com', skills: ['React', 'Vue', 'CSS'], aiNote: 'Strong frontend skills but limited backend experience.' },
  { id: 7, name: 'Aisha Mohammed', role: 'Customer Success Manager', location: 'Remote', match: 85, source: 'LinkedIn', stage: 'Sourced', email: 'aisha@example.com', skills: ['SaaS', 'Salesforce', 'Communication'], aiNote: 'Proven track record of reducing churn at Series B startup.' },
  { id: 8, name: 'David Kim', role: 'Product Manager', location: 'Chicago, IL', match: 77, source: 'Referral', stage: 'Screening', email: 'david@example.com', skills: ['Product Strategy', 'Analytics', 'Roadmap'], aiNote: 'Internal referral. Solid PM fundamentals, less enterprise experience.' },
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

export default function CandidatesPage() {
  const [selected, setSelected] = useState<Candidate | null>(null)

  return (
    <>
      <Header title="Candidates" />
      <main className="flex-1 p-6 space-y-4">

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 bg-white rounded-lg text-slate-600 hover:bg-slate-50">
              <Filter size={14} /> Filter
            </button>
            <select className="text-sm border border-slate-200 bg-white rounded-lg px-3 py-1.5 text-slate-600 outline-none">
              <option>All Roles</option>
              <option>Senior React Developer</option>
              <option>Product Manager</option>
              <option>UX Designer</option>
              <option>Data Analyst</option>
            </select>
          </div>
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
                <div className={`flex items-center justify-between mb-2 px-1`}>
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
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${matchColor(c.match)}`}>
                          {c.match}%
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-800 mt-1.5">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.role.split(' ').slice(0, 2).join(' ')}</p>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {c.skills.slice(0, 2).map(s => (
                          <span key={s} className="text-xs bg-white/70 text-slate-600 px-1.5 py-0.5 rounded">
                            {s}
                          </span>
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

      {/* Candidate Detail Panel */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end" onClick={() => setSelected(null)}>
          <div
            className="w-96 bg-white h-full shadow-2xl overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-lg font-bold">
                  {selected.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{selected.name}</h3>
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
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Mail size={14} className="text-slate-400" />
                  {selected.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <MapPin size={14} className="text-slate-400" />
                  {selected.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Phone size={14} className="text-slate-400" />
                  Source: {selected.source}
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map(s => (
                    <span key={s} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium">
                      {s}
                    </span>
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
