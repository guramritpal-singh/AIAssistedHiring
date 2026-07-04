'use client'

import Header from '@/components/Header'
import { useState } from 'react'
import { Mail, Calendar, CheckCircle, Clock, Send, Bot, Plus, Video } from 'lucide-react'

interface OutreachItem {
  id: number
  candidate: string
  role: string
  type: 'Email' | 'LinkedIn'
  status: 'Sent' | 'Opened' | 'Replied' | 'Scheduled' | 'Draft'
  sentAt: string
  preview: string
}

interface Meeting {
  id: number
  candidate: string
  role: string
  date: string
  time: string
  duration: string
  format: 'Video Call' | 'Phone' | 'In-Person'
  status: 'Confirmed' | 'Pending' | 'Completed'
}

const outreachItems: OutreachItem[] = [
  { id: 1, candidate: 'Sarah Chen', role: 'Senior React Developer', type: 'Email', status: 'Replied', sentAt: '2 hrs ago', preview: 'Hi Sarah, I came across your profile and was impressed by your work at Meta. We have an exciting React role...' },
  { id: 2, candidate: 'James Park', role: 'Senior React Developer', type: 'LinkedIn', status: 'Opened', sentAt: '4 hrs ago', preview: 'Hi James, your open-source contributions to the React ecosystem caught our AI\'s attention...' },
  { id: 3, candidate: 'Aisha Mohammed', role: 'Customer Success Manager', type: 'Email', status: 'Sent', sentAt: '6 hrs ago', preview: 'Hi Aisha, we\'re building something exciting and your background in SaaS CS is exactly what we need...' },
  { id: 4, candidate: 'Marcus Johnson', role: 'UX Designer', type: 'Email', status: 'Scheduled', sentAt: 'Sending at 9am', preview: 'Hi Marcus, your Dribbble portfolio — especially the design system work — stood out to us immediately...' },
  { id: 5, candidate: 'Tom Richards', role: 'Senior React Developer', type: 'LinkedIn', status: 'Replied', sentAt: 'Yesterday', preview: 'Hi Tom, we\'re looking for a React developer who values clean code and great UX...' },
  { id: 6, candidate: 'Elena Vasquez', role: 'Data Analyst', type: 'Email', status: 'Replied', sentAt: '2 days ago', preview: 'Hi Elena, our AI flagged your SQL + Python combination as a perfect fit for our data team...' },
]

const meetings: Meeting[] = [
  { id: 1, candidate: 'Sarah Chen', role: 'Senior React Developer', date: 'Mon Jul 7', time: '10:00 AM', duration: '30 min', format: 'Video Call', status: 'Confirmed' },
  { id: 2, candidate: 'Priya Nair', role: 'Product Manager', date: 'Mon Jul 7', time: '2:00 PM', duration: '45 min', format: 'Video Call', status: 'Confirmed' },
  { id: 3, candidate: 'James Park', role: 'Senior React Developer', date: 'Tue Jul 8', time: '11:00 AM', duration: '30 min', format: 'Video Call', status: 'Pending' },
  { id: 4, candidate: 'Elena Vasquez', role: 'Data Analyst', date: 'Tue Jul 8', time: '3:30 PM', duration: '45 min', format: 'In-Person', status: 'Confirmed' },
  { id: 5, candidate: 'Marcus Johnson', role: 'UX Designer', date: 'Wed Jul 9', time: '10:30 AM', duration: '30 min', format: 'Video Call', status: 'Pending' },
]

const statusConfig = {
  Sent: { color: 'bg-slate-100 text-slate-600', icon: Send },
  Opened: { color: 'bg-blue-100 text-blue-700', icon: Mail },
  Replied: { color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  Scheduled: { color: 'bg-violet-100 text-violet-700', icon: Clock },
  Draft: { color: 'bg-amber-100 text-amber-700', icon: Mail },
}

const meetingStatusConfig = {
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Completed: 'bg-slate-100 text-slate-600',
}

export default function OutreachPage() {
  const [showCompose, setShowCompose] = useState(false)

  const replied = outreachItems.filter(o => o.status === 'Replied').length
  const opened = outreachItems.filter(o => o.status === 'Opened').length

  return (
    <>
      <Header title="Outreach & Scheduling" />
      <main className="flex-1 p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Emails Sent', value: outreachItems.length.toString(), sub: 'this week' },
            { label: 'Open Rate', value: `${Math.round(((replied + opened) / outreachItems.length) * 100)}%`, sub: `${replied + opened} opened` },
            { label: 'Reply Rate', value: `${Math.round((replied / outreachItems.length) * 100)}%`, sub: `${replied} replied` },
            { label: 'Meetings Booked', value: meetings.length.toString(), sub: `${meetings.filter(m => m.status === 'Confirmed').length} confirmed` },
          ].map(s => (
            <div key={s.label} className="card">
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Outreach List */}
          <div className="card space-y-4 p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Outreach</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs text-blue-600">
                  <Bot size={12} /> AI-personalized
                </div>
                <button
                  onClick={() => setShowCompose(true)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors"
                >
                  <Plus size={12} /> Compose
                </button>
              </div>
            </div>
            <div className="divide-y divide-slate-50">
              {outreachItems.map(item => {
                const Cfg = statusConfig[item.status]
                const StatusIcon = Cfg.icon
                return (
                  <div key={item.id} className="px-5 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                          {item.candidate.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <span className="text-sm font-medium text-slate-800">{item.candidate}</span>
                          <span className="text-xs text-slate-400 ml-2">{item.role.split(' ').slice(0,2).join(' ')}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">{item.sentAt}</span>
                        <span className={`badge ${Cfg.color} flex items-center gap-1`}>
                          <StatusIcon size={10} />{item.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 ml-9">{item.preview}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Meetings */}
          <div className="card space-y-0 p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Meet &amp; Greets</h2>
              <span className="text-xs text-slate-500">Next 7 days</span>
            </div>
            <div className="divide-y divide-slate-50">
              {meetings.map(m => (
                <div key={m.id} className="px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 text-center w-12">
                      <div className="text-xs text-slate-400">{m.date.split(' ')[0]}</div>
                      <div className="text-sm font-bold text-slate-800">{m.date.split(' ').slice(1).join(' ')}</div>
                    </div>
                    <div className="w-px h-10 bg-slate-200" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-slate-800 text-sm">{m.candidate}</p>
                        <span className={`badge ${meetingStatusConfig[m.status]}`}>{m.status}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><Clock size={10} />{m.time} · {m.duration}</span>
                        <span className="flex items-center gap-1"><Video size={10} />{m.format}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-100">
              <button className="w-full flex items-center justify-center gap-2 py-2 border border-dashed border-slate-300 rounded-lg text-xs text-slate-500 hover:bg-slate-50 transition-colors">
                <Plus size={12} /> Schedule New Meeting
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-semibold text-slate-800">Compose Outreach</h2>
                <p className="text-xs text-slate-500 mt-0.5">AI will personalize the message for each candidate</p>
              </div>
              <button onClick={() => setShowCompose(false)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Candidate</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30">
                  <option>Select candidate...</option>
                  <option>Sarah Chen</option>
                  <option>James Park</option>
                  <option>Marcus Johnson</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Channel</label>
                <div className="flex gap-3">
                  {['Email', 'LinkedIn'].map(ch => (
                    <label key={ch} className="flex items-center gap-1.5 text-sm text-slate-600 cursor-pointer">
                      <input type="radio" name="channel" className="accent-blue-500" defaultChecked={ch === 'Email'} />
                      {ch}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Tone</label>
                <div className="flex gap-2">
                  {['Professional', 'Friendly', 'Brief'].map(t => (
                    <button key={t} className="px-3 py-1 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 first:bg-blue-50 first:text-blue-700 first:border-blue-200">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Key Points to Mention</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Highlight their GitHub contributions, mention our remote-first culture, emphasize equity compensation..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 resize-none"
                />
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <Bot size={16} className="text-blue-600 shrink-0" />
                <p className="text-xs text-blue-700">
                  AI will craft a personalized message using the candidate&apos;s background, skills, and the role requirements.
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-slate-100">
              <button onClick={() => setShowCompose(false)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={() => setShowCompose(false)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                <Send size={14} /> Generate &amp; Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
