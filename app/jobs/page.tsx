'use client'

import Header from '@/components/Header'
import Link from 'next/link'
import { useState } from 'react'
import {
  Plus,
  MapPin,
  Clock,
  Users,
  Briefcase,
  Globe,
  DollarSign,
  Bot,
  ChevronDown,
  ChevronRight,
  HelpCircle,
} from 'lucide-react'
import { jobs, stageColors, competitionColor } from '@/lib/jobs'

export default function JobsPage() {
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<'All' | 'Active' | 'Closed'>('All')
  const [expandedQuestions, setExpandedQuestions] = useState<number | null>(null)

  const filtered = jobs.filter(j => filter === 'All' || j.status === filter)

  return (
    <>
      <Header title="Jobs" />
      <main className="flex-1 p-6 space-y-5">

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {(['All', 'Active', 'Closed'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus size={16} /> Post New Job
          </button>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map(job => (
            <div key={job.id} className="card hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Briefcase size={15} className="text-blue-600" />
                  </div>
                  <div>
                    <Link href={`/jobs/${job.id}`} className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors hover:underline">
                      {job.title}
                    </Link>
                    <p className="text-xs text-slate-500">{job.dept} · {job.type}</p>
                  </div>
                </div>
                <span className={`badge ${stageColors[job.stage]}`}>{job.stage}</span>
              </div>

              <p className="text-xs text-slate-500 mb-3 line-clamp-2">{job.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {job.mustHaves.map(tag => (
                  <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">{tag}</span>
                ))}
              </div>

              {/* LinkedIn HA Feature: Talent Pool Signal */}
              <div className="flex items-center gap-3 mb-3 p-2.5 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Users size={11} className="text-blue-500" />
                  <span className="font-medium">{job.talentPoolSize}</span>
                  <span className="text-slate-400">in talent pool</span>
                </div>
                <div className="w-px h-3 bg-slate-200" />
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-400">Competition:</span>
                  <span className={`badge ${competitionColor[job.competitionLevel]}`}>{job.competitionLevel}</span>
                </div>
              </div>

              {/* LinkedIn HA Feature: AI Screening Questions (expandable) */}
              <div className="border border-slate-100 rounded-lg overflow-hidden mb-3">
                <button
                  onClick={() => setExpandedQuestions(expandedQuestions === job.id ? null : job.id)}
                  className="w-full flex items-center justify-between px-3 py-2 bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-xs font-medium text-blue-700">
                    <HelpCircle size={12} />
                    AI Screening Questions ({job.screeningQuestions.length})
                  </div>
                  <ChevronDown
                    size={13}
                    className={`text-blue-500 transition-transform ${expandedQuestions === job.id ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedQuestions === job.id && (
                  <div className="px-3 py-2 space-y-2 bg-white">
                    {job.screeningQuestions.map((q, i) => (
                      <div key={i} className="flex gap-2 text-xs text-slate-700">
                        <span className="shrink-0 font-semibold text-blue-500">{i + 1}.</span>
                        <span>{q}</span>
                      </div>
                    ))}
                    <div className="pt-1 flex items-center gap-1 text-xs text-slate-400">
                      <Bot size={11} /> AI-generated · tailored to this role
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
                <span className="flex items-center gap-1"><DollarSign size={11} />{job.salary}</span>
                <span className="flex items-center gap-1"><Clock size={11} />{job.posted}</span>
                <span className="flex items-center gap-1 ml-auto text-slate-700 font-medium">
                  <Users size={11} />{job.candidates} candidates
                </span>
              </div>

              <Link
                href={`/jobs/${job.id}`}
                className="mt-3 flex items-center justify-center gap-1 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
              >
                View Details <ChevronRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      </main>

      {/* Post New Job Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-semibold text-slate-800">Post New Job</h2>
                <p className="text-xs text-slate-500 mt-0.5">AI will auto-draft, generate screening questions, and post to job boards</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Department</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30">
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Sales</option>
                    <option>Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Employment Type</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
                <div className="flex gap-3">
                  {['Remote', 'Hybrid', 'On-site'].map(l => (
                    <label key={l} className="flex items-center gap-1.5 text-sm text-slate-600 cursor-pointer">
                      <input type="radio" name="location" className="accent-blue-500" defaultChecked={l === 'Remote'} />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Describe the role in plain English</label>
                <textarea
                  rows={3}
                  placeholder="e.g. We need a React developer to rebuild our customer portal. Must have TypeScript experience. Nice to have: Node.js..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 resize-none"
                />
              </div>
              <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                <Bot size={16} className="text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs text-blue-700 space-y-1">
                  <p className="font-semibold">AI will automatically:</p>
                  <ul className="list-disc list-inside space-y-0.5 text-blue-600">
                    <li>Draft a polished job description</li>
                    <li>Generate 5 role-specific screening questions</li>
                    <li>Post to LinkedIn, Indeed & Glassdoor</li>
                    <li>Show talent pool size & competition level</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                <Globe size={14} /> Post & Start Sourcing
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
