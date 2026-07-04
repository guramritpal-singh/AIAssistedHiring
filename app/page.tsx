import Header from '@/components/Header'
import {
  Briefcase,
  Users,
  Video,
  Clock,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Bot,
  Calendar,
  Star,
  Lightbulb,
  BarChart2,
  AlertTriangle,
  Zap,
} from 'lucide-react'

const metrics = [
  { label: 'Active Jobs', value: '5', delta: '+2 this week', icon: Briefcase, light: 'bg-blue-50 text-blue-600' },
  { label: 'Candidates in Pipeline', value: '48', delta: '+14 sourced today', icon: Users, light: 'bg-violet-50 text-violet-600' },
  { label: 'Interviews Scheduled', value: '12', delta: '3 pending review', icon: Video, light: 'bg-emerald-50 text-emerald-600' },
  { label: 'Avg. Time to Hire', value: '8 days', delta: '↓ 3 days vs last month', icon: Clock, light: 'bg-amber-50 text-amber-600' },
]

const recentActivity = [
  { text: 'AI sourced 8 candidates for Senior React Developer', time: '10 min ago', icon: Bot, color: 'text-blue-500' },
  { text: 'AI interview completed — Sarah Chen (Product Manager)', time: '1 hr ago', icon: Video, color: 'text-violet-500' },
  { text: '5 candidates shortlisted for UX Designer role', time: '2 hrs ago', icon: Star, color: 'text-amber-500' },
  { text: 'Meet & greet scheduled with James Park — Monday 10am', time: '3 hrs ago', icon: Calendar, color: 'text-emerald-500' },
  { text: 'Offer extended to Priya Nair — Data Analyst', time: 'Yesterday', icon: CheckCircle, color: 'text-emerald-600' },
]

const activeJobs = [
  { title: 'Senior React Developer', dept: 'Engineering', candidates: 18, stage: 'Screening', match: 87 },
  { title: 'Product Manager', dept: 'Product', candidates: 12, stage: 'Interviews', match: 92 },
  { title: 'UX Designer', dept: 'Design', candidates: 9, stage: 'Shortlisted', match: 78 },
  { title: 'Data Analyst', dept: 'Analytics', candidates: 6, stage: 'Offer', match: 95 },
]

const stageColors: Record<string, string> = {
  Sourcing: 'bg-slate-100 text-slate-600',
  Screening: 'bg-blue-100 text-blue-700',
  Interviews: 'bg-violet-100 text-violet-700',
  Shortlisted: 'bg-amber-100 text-amber-700',
  Offer: 'bg-emerald-100 text-emerald-700',
}

// LinkedIn HA-inspired: proactive next-best-action suggestions
const suggestedActions = [
  {
    priority: 'high',
    icon: AlertTriangle,
    color: 'text-amber-600',
    bg: 'bg-amber-50 border-amber-200',
    title: '3 candidates haven\'t been contacted in 5+ days',
    sub: 'Senior React Developer · Risk of losing interest',
    cta: 'Send AI Outreach',
  },
  {
    priority: 'high',
    icon: Star,
    color: 'text-blue-600',
    bg: 'bg-blue-50 border-blue-200',
    title: 'Sarah Chen replied to your outreach',
    sub: 'Responded within 2 hrs — high intent signal',
    cta: 'Schedule Interview',
  },
  {
    priority: 'medium',
    icon: Users,
    color: 'text-violet-600',
    bg: 'bg-violet-50 border-violet-200',
    title: 'UX Designer role has a thin pipeline (9 candidates)',
    sub: 'Market is competitive — expand sourcing to Dribbble & Behance',
    cta: 'Expand Sourcing',
  },
  {
    priority: 'medium',
    icon: CheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-emerald-200',
    title: '2 interview reviews pending your feedback',
    sub: 'Tom Richards & David Kim · AI is waiting to re-rank',
    cta: 'Review Now',
  },
]

// LinkedIn HA-inspired: talent market insights per role
const marketInsights = [
  { role: 'Sr. React Dev', supply: 'High', competition: 'High', avgDays: 24, salaryBenchmark: '$138k', trend: 'up' },
  { role: 'Product Manager', supply: 'Medium', competition: 'Medium', avgDays: 19, salaryBenchmark: '$115k', trend: 'stable' },
  { role: 'UX Designer', supply: 'Low', competition: 'High', avgDays: 31, salaryBenchmark: '$97k', trend: 'up' },
]

const supplyColor: Record<string, string> = {
  High: 'text-emerald-600 bg-emerald-50',
  Medium: 'text-amber-600 bg-amber-50',
  Low: 'text-red-600 bg-red-50',
}

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" />
      <main className="flex-1 p-6 space-y-6">

        {/* Metric Cards */}
        <div className="grid grid-cols-4 gap-4">
          {metrics.map(({ label, value, delta, icon: Icon, light }) => (
            <div key={label} className="card flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 font-medium">{label}</span>
                <div className={`p-2 rounded-lg ${light}`}><Icon size={16} /></div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{value}</div>
              <div className="flex items-center gap-1 text-xs text-emerald-600">
                <TrendingUp size={11} />{delta}
              </div>
            </div>
          ))}
        </div>

        {/* LinkedIn HA Feature: AI Suggested Actions */}
        <div className="card space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 bg-blue-100 rounded-lg">
              <Lightbulb size={14} className="text-blue-600" />
            </div>
            <h2 className="font-semibold text-slate-800">AI Suggested Actions</h2>
            <span className="text-xs text-slate-400 ml-auto">Updated just now</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {suggestedActions.map((a, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${a.bg}`}>
                <a.icon size={15} className={`${a.color} mt-0.5 shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-snug">{a.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{a.sub}</p>
                </div>
                <button className="shrink-0 text-xs font-medium text-blue-600 hover:underline whitespace-nowrap">
                  {a.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Active Jobs Table */}
          <div className="card col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Active Jobs</h2>
              <a href="/jobs" className="text-xs text-blue-600 flex items-center gap-1 hover:underline">
                View all <ArrowRight size={12} />
              </a>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="pb-2 font-medium">Position</th>
                  <th className="pb-2 font-medium">Dept</th>
                  <th className="pb-2 font-medium">Candidates</th>
                  <th className="pb-2 font-medium">Stage</th>
                  <th className="pb-2 font-medium">AI Match</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {activeJobs.map((job) => (
                  <tr key={job.title} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-medium text-slate-800">{job.title}</td>
                    <td className="py-3 text-slate-500">{job.dept}</td>
                    <td className="py-3 text-slate-700">{job.candidates}</td>
                    <td className="py-3">
                      <span className={`badge ${stageColors[job.stage]}`}>{job.stage}</span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                          <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${job.match}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-slate-600">{job.match}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Activity Feed */}
          <div className="card space-y-4">
            <h2 className="font-semibold text-slate-800">AI Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div className={`mt-0.5 shrink-0 ${a.color}`}><a.icon size={15} /></div>
                  <div>
                    <p className="text-xs text-slate-700 leading-snug">{a.text}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LinkedIn HA Feature: Talent Market Insights */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-violet-100 rounded-lg">
              <BarChart2 size={14} className="text-violet-600" />
            </div>
            <h2 className="font-semibold text-slate-800">Talent Market Insights</h2>
            <span className="badge bg-violet-50 text-violet-600 ml-1">Powered by AI</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {marketInsights.map(m => (
              <div key={m.role} className="p-4 bg-slate-50 rounded-xl space-y-3">
                <p className="text-sm font-semibold text-slate-800">{m.role}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Talent supply</span>
                    <span className={`badge ${supplyColor[m.supply]}`}>{m.supply}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Competition</span>
                    <span className={`badge ${supplyColor[m.competition]}`}>{m.competition}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Avg. time to fill</span>
                    <span className="font-semibold text-slate-700">{m.avgDays} days</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Salary benchmark</span>
                    <span className="font-semibold text-slate-700">{m.salaryBenchmark}</span>
                  </div>
                </div>
                <div className={`text-xs flex items-center gap-1 font-medium ${m.trend === 'up' ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {m.trend === 'up' ? '⬆ Demand rising — hire fast' : '→ Stable market'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Agent Status Bar */}
        <div className="card bg-gradient-to-r from-slate-900 to-slate-800 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={18} className="text-blue-400" />
                <span className="font-semibold">AI Recruitment Agent</span>
                <span className="badge bg-emerald-500/20 text-emerald-400">LIVE</span>
              </div>
              <p className="text-slate-400 text-sm">
                Sourcing candidates for 3 open roles · Screening 12 applicants · 2 AI interviews in progress
              </p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium transition-colors">
              View Agent Log
            </button>
          </div>
        </div>

      </main>
    </>
  )
}
