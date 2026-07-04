'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Video, Clock, CheckCircle, Bot, Play, Eye, AlertCircle, Calendar, HelpCircle, ChevronDown } from 'lucide-react'

interface Interview {
  id: number
  candidate: string
  role: string
  date: string
  time: string
  duration: string
  type: 'AI-led' | 'Human'
  status: 'Completed' | 'In Progress' | 'Scheduled' | 'Pending Review'
  score?: number
  highlights?: string[]
  concerns?: string[]
}

const interviews: Interview[] = [
  {
    id: 1, candidate: 'Sarah Chen', role: 'Senior React Developer',
    date: 'Today', time: '9:00 AM', duration: '28 min', type: 'AI-led', status: 'Completed',
    score: 91,
    highlights: ['Strong system design knowledge', 'Clear communication', 'Excellent TypeScript depth'],
    concerns: ['Limited backend experience'],
  },
  {
    id: 2, candidate: 'James Park', role: 'Senior React Developer',
    date: 'Today', time: '11:30 AM', duration: '31 min', type: 'AI-led', status: 'Completed',
    score: 85,
    highlights: ['Open source contributor', 'Fast problem solver', 'Strong Go/backend combo'],
    concerns: ['Prefers remote only', 'Notice period 6 weeks'],
  },
  {
    id: 3, candidate: 'Priya Nair', role: 'Product Manager',
    date: 'Today', time: '2:00 PM', duration: '—', type: 'AI-led', status: 'In Progress',
  },
  {
    id: 4, candidate: 'Marcus Johnson', role: 'UX Designer',
    date: 'Tomorrow', time: '10:00 AM', duration: '—', type: 'AI-led', status: 'Scheduled',
  },
  {
    id: 5, candidate: 'David Kim', role: 'Product Manager',
    date: 'Tomorrow', time: '3:00 PM', duration: '—', type: 'AI-led', status: 'Scheduled',
  },
  {
    id: 6, candidate: 'Tom Richards', role: 'Senior React Developer',
    date: 'Jul 6', time: '1:00 PM', duration: '25 min', type: 'AI-led', status: 'Pending Review',
    score: 72,
    highlights: ['Good React fundamentals', 'Eager to learn'],
    concerns: ['CSS-only frontend focus', 'No TypeScript production exp'],
  },
]

// LinkedIn HA Feature: AI-generated interview question bank per role
const questionBank: Record<string, { category: string; questions: string[] }[]> = {
  'Senior React Developer': [
    {
      category: 'Technical Depth',
      questions: [
        'Describe how React reconciliation works under the hood — what are its limitations?',
        'How would you architect a large-scale React app to avoid prop-drilling without overusing context?',
        'Walk me through your approach to code-splitting and lazy loading in a production app.',
      ],
    },
    {
      category: 'Problem Solving',
      questions: [
        'You have a component re-rendering 60x per second. How do you diagnose and fix it?',
        'How do you handle optimistic updates and rollback in a React + REST API setup?',
      ],
    },
    {
      category: 'Culture & Collaboration',
      questions: [
        'Tell me about a time you disagreed with a design decision — how did you handle it?',
        'How do you approach mentoring junior developers on your team?',
      ],
    },
  ],
  'Product Manager': [
    {
      category: 'Strategy',
      questions: [
        'How do you decide what NOT to build? Walk me through a recent example.',
        'Describe your framework for prioritizing a backlog when engineering capacity is constrained.',
      ],
    },
    {
      category: 'Execution',
      questions: [
        'Tell me about a product launch that didn\'t go as planned. What happened and what did you learn?',
        'How do you define and measure product success for a B2B SaaS feature?',
      ],
    },
    {
      category: 'Culture & Collaboration',
      questions: [
        'How do you build alignment between engineering, design, and sales on a new feature?',
        'Tell me about a time you had to say no to a stakeholder request.',
      ],
    },
  ],
  'UX Designer': [
    {
      category: 'Craft',
      questions: [
        'Walk me through your end-to-end design process for a feature from discovery to delivery.',
        'How do you balance aesthetic quality with speed when under a tight deadline?',
      ],
    },
    {
      category: 'Research',
      questions: [
        'Describe a time user research changed your design direction significantly.',
        'How do you conduct usability tests when you have limited access to real users?',
      ],
    },
  ],
}

const statusConfig = {
  'Completed': { color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  'In Progress': { color: 'bg-blue-100 text-blue-700', icon: Play },
  'Scheduled': { color: 'bg-slate-100 text-slate-600', icon: Calendar },
  'Pending Review': { color: 'bg-amber-100 text-amber-700', icon: AlertCircle },
}

function ScoreGauge({ score }: { score: number }) {
  const color = score >= 90 ? '#10b981' : score >= 80 ? '#3b82f6' : score >= 70 ? '#f59e0b' : '#ef4444'
  const offset = 100 - score
  return (
    <div className="relative w-16 h-16">
      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
        <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3" />
        <circle cx="18" cy="18" r="15.9" fill="none" stroke={color} strokeWidth="3"
          strokeDasharray={`${score} ${offset}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-slate-800">{score}</span>
      </div>
    </div>
  )
}

export default function InterviewsPage() {
  const [selected, setSelected] = useState<Interview | null>(null)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const roleQuestions = selected ? (questionBank[selected.role] ?? questionBank['Senior React Developer']) : []

  return (
    <>
      <Header title="Interviews" />
      <main className="flex-1 p-6 space-y-5">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Interviews', value: '12', sub: 'this week' },
            { label: 'Completed', value: '8', sub: 'avg 29 min each' },
            { label: 'In Progress', value: '1', sub: 'live now' },
            { label: 'Avg AI Score', value: '83', sub: 'out of 100' },
          ].map(s => (
            <div key={s.label} className="card">
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Interview List */}
        <div className="card space-y-1 p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Interview Queue</h2>
            <div className="flex items-center gap-1.5 text-xs text-blue-600">
              <Bot size={13} /> AI-led interviews run automatically 24/7
            </div>
          </div>
          {interviews.map(iv => {
            const Cfg = statusConfig[iv.status]
            const StatusIcon = Cfg.icon
            return (
              <div
                key={iv.id}
                onClick={() => iv.score !== undefined ? setSelected(iv) : null}
                className={`flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0 transition-colors ${iv.score !== undefined ? 'hover:bg-slate-50 cursor-pointer' : ''}`}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {iv.candidate.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 text-sm">{iv.candidate}</p>
                  <p className="text-xs text-slate-500">{iv.role}</p>
                </div>
                <div className="text-center hidden md:block">
                  <p className="text-xs font-medium text-slate-700">{iv.date}</p>
                  <p className="text-xs text-slate-400">{iv.time}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 w-20 justify-center">
                  <Clock size={12} />{iv.duration}
                </div>
                <div className="flex items-center gap-1 text-xs text-blue-600 w-16">
                  <Bot size={12} />{iv.type}
                </div>
                <span className={`badge ${Cfg.color} flex items-center gap-1`}>
                  <StatusIcon size={11} />{iv.status}
                </span>
                {iv.score !== undefined ? (
                  <div className="flex items-center gap-2">
                    <ScoreGauge score={iv.score} />
                    <Eye size={15} className="text-slate-400" />
                  </div>
                ) : <div className="w-16" />}
              </div>
            )
          })}
        </div>
      </main>

      {/* Interview Detail Panel */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end" onClick={() => setSelected(null)}>
          <div className="w-[460px] bg-white h-full shadow-2xl overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-100 flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">{selected.candidate}</h3>
                <p className="text-sm text-slate-500">{selected.role} · {selected.date} {selected.time}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>

            <div className="p-5 space-y-5">
              {/* Score */}
              <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl">
                {selected.score !== undefined && <ScoreGauge score={selected.score} />}
                <div>
                  <p className="text-xs text-slate-500 mb-1">AI Interview Score</p>
                  <p className="text-2xl font-bold text-slate-900">{selected.score}/100</p>
                  <p className="text-xs text-slate-500 mt-0.5">Duration: {selected.duration}</p>
                </div>
              </div>

              {/* Highlights */}
              {selected.highlights && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Strengths</h4>
                  {selected.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle size={14} className="text-emerald-500 shrink-0" />{h}
                    </div>
                  ))}
                </div>
              )}

              {/* Concerns */}
              {selected.concerns && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Concerns</h4>
                  {selected.concerns.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <AlertCircle size={14} className="text-amber-500 shrink-0" />{c}
                    </div>
                  ))}
                </div>
              )}

              {/* AI Summary */}
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-1.5 mb-2">
                  <Bot size={13} className="text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">AI Summary</span>
                </div>
                <p className="text-sm text-slate-700">
                  This candidate demonstrated solid technical foundations and clear communication. Their responses showed
                  depth in core competencies with minor gaps noted. Recommended for human review and final interview scheduling.
                </p>
              </div>

              {/* LinkedIn HA Feature: AI Interview Question Bank */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle size={11} /> AI Question Bank — {selected.role}
                </h4>
                <p className="text-xs text-slate-400">Use these for your follow-up human interview</p>
                <div className="space-y-2">
                  {roleQuestions.map(cat => (
                    <div key={cat.category} className="border border-slate-100 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setExpandedCategory(expandedCategory === cat.category ? null : cat.category)}
                        className="w-full flex items-center justify-between px-3 py-2.5 bg-slate-50 hover:bg-slate-100 transition-colors"
                      >
                        <span className="text-xs font-semibold text-slate-700">{cat.category}</span>
                        <ChevronDown size={13} className={`text-slate-400 transition-transform ${expandedCategory === cat.category ? 'rotate-180' : ''}`} />
                      </button>
                      {expandedCategory === cat.category && (
                        <div className="px-3 py-2 space-y-2 bg-white">
                          {cat.questions.map((q, i) => (
                            <div key={i} className="flex gap-2 text-xs text-slate-700 py-1 border-b border-slate-50 last:border-0">
                              <span className="font-semibold text-blue-400 shrink-0">{i + 1}.</span>
                              <span>{q}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Bot size={10} /> AI-generated from job requirements & candidate profile
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
                  Move to Shortlist
                </button>
                <button className="w-full py-2.5 border border-slate-200 text-slate-700 text-sm rounded-xl hover:bg-slate-50 transition-colors">
                  Schedule Meet &amp; Greet
                </button>
                <button className="w-full py-2.5 border border-red-100 text-red-600 text-sm rounded-xl hover:bg-red-50 transition-colors">
                  Archive Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
