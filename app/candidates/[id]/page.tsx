import Header from '@/components/Header'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CheckCircle,
  BadgeCheck,
  Trophy,
  Star,
} from 'lucide-react'
import { candidates } from '@/lib/candidates'

export function generateStaticParams() {
  return candidates.map(c => ({ id: String(c.id) }))
}

const rankBadgeClass: Record<number, string> = {
  1: 'bg-gradient-to-r from-amber-400 to-yellow-300 text-white',
  2: 'bg-gradient-to-r from-slate-400 to-slate-300 text-white',
  3: 'bg-gradient-to-r from-orange-600 to-orange-400 text-white',
}

function matchColor(score: number) {
  if (score >= 90) return 'text-emerald-600 bg-emerald-50'
  if (score >= 80) return 'text-blue-600 bg-blue-50'
  return 'text-slate-600 bg-slate-100'
}

export default async function CandidateDetailsPage({ params }: PageProps<'/candidates/[id]'>) {
  const { id } = await params
  const candidate = candidates.find(c => c.id === Number(id))

  if (!candidate) notFound()

  const [firstName, ...rest] = candidate.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <>
      <Header title={candidate.name} />
      <main className="flex-1 p-6 space-y-4">
        <Link href="/pipeline" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
          <ArrowLeft size={12} /> Back to Pipeline
        </Link>

        {/* Candidate Overview */}
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-lg font-bold">
                  {firstName[0]}{lastName[0] ?? ''}
                </div>
                {candidate.verified && (
                  <BadgeCheck size={16} className="absolute -bottom-1 -right-1 text-blue-500 bg-white rounded-full" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{firstName} {lastName}</h3>
                <p className="text-sm text-slate-500">{candidate.role}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin size={11} />{candidate.location}
                </p>
              </div>
            </div>

            {/* Candidate Rank — top right */}
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span className={`badge flex items-center gap-1 ${rankBadgeClass[candidate.rank] ?? 'bg-blue-50 text-blue-700'}`}>
                {candidate.rank === 1 ? <Trophy size={11} /> : null} Rank #{candidate.rank}
              </span>
              <span className={`badge ${matchColor(candidate.match)}`}>{candidate.match}% Match</span>
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 text-sm text-slate-700"><Mail size={14} className="text-slate-400" />{candidate.email}</div>
            <div className="flex items-center gap-2 text-sm text-slate-700"><Phone size={14} className="text-slate-400" />{candidate.phone}</div>
          </div>
        </div>

        {/* Skillset */}
        <div className="card space-y-3">
          <h2 className="font-semibold text-slate-800">Skillset</h2>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.map(s => (
              <span key={s} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium">{s}</span>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="card space-y-3">
          <h2 className="font-semibold text-slate-800">Strengths</h2>
          <div className="space-y-2">
            {candidate.strengths.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />{s}
              </div>
            ))}
          </div>
        </div>

        {/* Work History */}
        <div className="card space-y-3">
          <h2 className="font-semibold text-slate-800">Work History</h2>
          <div className="space-y-3">
            {candidate.workHistory.map((w, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="p-2 bg-slate-50 rounded-lg shrink-0">
                  <Briefcase size={13} className="text-slate-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{w.title}</p>
                  <p className="text-xs text-slate-500">{w.company} · {w.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Match */}
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 mb-1">AI Match Score</p>
            <p className="text-2xl font-bold text-slate-900">{candidate.match}%</p>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={14} className={i <= Math.round(candidate.match / 20) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
