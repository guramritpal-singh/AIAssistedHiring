'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import {
  Plus,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  Briefcase,
  Globe,
  DollarSign,
  Bot,
} from 'lucide-react'

const jobs = [
  {
    id: 1,
    title: 'Senior React Developer',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Remote',
    salary: '$120k – $160k',
    posted: '3 days ago',
    candidates: 18,
    stage: 'Screening',
    status: 'Active',
    description: 'Build and maintain high-performance web applications using React and TypeScript.',
    mustHaves: ['5+ years React', 'TypeScript', 'Node.js'],
  },
  {
    id: 2,
    title: 'Product Manager',
    dept: 'Product',
    type: 'Full-time',
    location: 'Hybrid — Chicago',
    salary: '$100k – $130k',
    posted: '5 days ago',
    candidates: 12,
    stage: 'Interviews',
    status: 'Active',
    description: 'Lead product roadmap and work cross-functionally with design and engineering.',
    mustHaves: ['3+ years PM', 'B2B SaaS', 'Agile'],
  },
  {
    id: 3,
    title: 'UX Designer',
    dept: 'Design',
    type: 'Full-time',
    location: 'On-site — Chicago',
    salary: '$85k – $110k',
    posted: '1 week ago',
    candidates: 9,
    stage: 'Shortlisted',
    status: 'Active',
    description: 'Design intuitive user experiences for our SaaS platform.',
    mustHaves: ['Figma', 'User Research', 'Design Systems'],
  },
  {
    id: 4,
    title: 'Data Analyst',
    dept: 'Analytics',
    type: 'Full-time',
    location: 'Remote',
    salary: '$75k – $95k',
    posted: '2 weeks ago',
    candidates: 6,
    stage: 'Offer',
    status: 'Active',
    description: 'Analyze business data and surface insights to drive decision-making.',
    mustHaves: ['SQL', 'Python', 'Tableau'],
  },
  {
    id: 5,
    title: 'Customer Success Manager',
    dept: 'Customer Success',
    type: 'Full-time',
    location: 'Remote',
    salary: '$70k – $90k',
    posted: '3 weeks ago',
    candidates: 3,
    stage: 'Sourcing',
    status: 'Active',
    description: 'Own customer relationships and drive retention and expansion.',
    mustHaves: ['SaaS experience', 'CRM tools', 'Communication'],
  },
  {
    id: 6,
    title: 'Backend Engineer (Go)',
    dept: 'Engineering',
    type: 'Contract',
    location: 'Remote',
    salary: '$80 – $120/hr',
    posted: '1 month ago',
    candidates: 22,
    stage: 'Hired',
    status: 'Closed',
    description: 'Build scalable backend services using Go and Kubernetes.',
    mustHaves: ['Go', 'Kubernetes', 'PostgreSQL'],
  },
]

const stageColors: Record<string, string> = {
  Sourcing: 'bg-slate-100 text-slate-600',
  Screening: 'bg-blue-100 text-blue-700',
  Interviews: 'bg-violet-100 text-violet-700',
  Shortlisted: 'bg-amber-100 text-amber-700',
  Offer: 'bg-orange-100 text-orange-700',
  Hired: 'bg-emerald-100 text-emerald-700',
}

export default function JobsPage() {
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<'All' | 'Active' | 'Closed'>('All')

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
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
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
            <Plus size={16} />
            Post New Job
          </button>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map(job => (
            <div key={job.id} className="card hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Briefcase size={15} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-xs text-slate-500">{job.dept} · {job.type}</p>
                    </div>
                  </div>
                </div>
                <span className={`badge ${stageColors[job.stage]}`}>{job.stage}</span>
              </div>

              <p className="text-xs text-slate-500 mb-3 line-clamp-2">{job.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {job.mustHaves.map(tag => (
                  <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
                <span className="flex items-center gap-1"><DollarSign size={11} />{job.salary}</span>
                <span className="flex items-center gap-1"><Clock size={11} />{job.posted}</span>
                <span className="flex items-center gap-1 ml-auto text-slate-700 font-medium">
                  <Users size={11} />{job.candidates} candidates
                </span>
              </div>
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
                <p className="text-xs text-slate-500 mt-0.5">AI will auto-draft and post to job boards</p>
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
                <div className="flex gap-2">
                  {['Remote', 'Hybrid', 'On-site'].map(l => (
                    <label key={l} className="flex items-center gap-1.5 text-sm text-slate-600 cursor-pointer">
                      <input type="radio" name="location" className="accent-blue-500" defaultChecked={l === 'Remote'} />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Describe the role in plain English
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. We need a React developer to rebuild our customer portal. Must have TypeScript experience. Nice to have: Node.js..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 resize-none"
                />
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <Bot size={16} className="text-blue-600 shrink-0" />
                <p className="text-xs text-blue-700">
                  AI will generate a polished job description and post to LinkedIn, Indeed, and Glassdoor automatically.
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-slate-100">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Globe size={14} />
                Post & Start Sourcing
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
