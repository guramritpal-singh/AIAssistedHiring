import Header from '@/components/Header'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  MapPin,
  Clock,
  Users,
  Briefcase,
  DollarSign,
  Bot,
  HelpCircle,
  Mail,
} from 'lucide-react'
import { jobs, stageColors, competitionColor } from '@/lib/jobs'
import { candidates } from '@/lib/candidates'

export function generateStaticParams() {
  return jobs.map(job => ({ id: String(job.id) }))
}

export default async function JobDetailsPage({ params }: PageProps<'/jobs/[id]'>) {
  const { id } = await params
  const job = jobs.find(j => j.id === Number(id))

  if (!job) notFound()

  const applicants = candidates.filter(c => c.role === job.title)

  return (
    <>
      <Header title={job.title} />
      <main className="flex-1 p-6 space-y-4">
        <Link href="/jobs" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition-colors">
          <ArrowLeft size={12} /> Back to Jobs
        </Link>

        {/* Job Details */}
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Briefcase size={15} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{job.title}</h3>
                <p className="text-xs text-slate-500">{job.dept} · {job.type}</p>
              </div>
            </div>
            <span className={`badge ${stageColors[job.stage]}`}>{job.stage}</span>
          </div>

          <p className="text-sm text-slate-600 mb-3">{job.description}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {job.mustHaves.map(tag => (
              <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">{tag}</span>
            ))}
          </div>

          {/* Talent Pool Signal */}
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

          {/* AI Screening Questions */}
          <div className="border border-slate-100 rounded-lg overflow-hidden mb-3">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-xs font-medium text-blue-700">
              <HelpCircle size={12} />
              AI Screening Questions ({job.screeningQuestions.length})
            </div>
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

        {/* Candidates Table */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-slate-800">Candidates for this Role</h2>
          {applicants.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="pb-2 font-medium">Name</th>
                  <th className="pb-2 font-medium">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {applicants.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-medium text-slate-800">
                      <Link href={`/candidates/${c.id}`} className="hover:text-blue-600 hover:underline">
                        {c.name}
                      </Link>
                    </td>
                    <td className="py-3 text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Mail size={12} className="text-slate-400" />{c.email}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-slate-400">No candidates in the pipeline for this role yet.</p>
          )}
        </div>
      </main>
    </>
  )
}
