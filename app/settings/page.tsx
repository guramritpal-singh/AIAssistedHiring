'use client'

import Header from '@/components/Header'
import { Bot, Globe, Bell, Key, Users, Building } from 'lucide-react'

type Field =
  | { label: string; type: 'text' | 'number' | 'textarea'; value: string }
  | { label: string; type: 'toggle'; value: boolean }
  | { label: string; type: 'select'; value: string; options: string[] }

type Integration = { name: string; connected: boolean; logo: string }

type Section =
  | { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; desc: string; fields: Field[]; integrations?: never }
  | { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; desc: string; integrations: Integration[]; fields?: never }

const sections: Section[] = [
  {
    icon: Building,
    title: 'Company Profile',
    desc: 'Name, industry, size, and culture details used by AI for candidate matching.',
    fields: [
      { label: 'Company Name', type: 'text', value: 'Acme Corp' },
      { label: 'Industry', type: 'select', value: 'SaaS / Technology', options: ['SaaS / Technology', 'Finance', 'Healthcare', 'Retail', 'Manufacturing'] },
      { label: 'Company Size', type: 'select', value: '11–50 employees', options: ['1–10 employees', '11–50 employees', '51–200 employees', '200+ employees'] },
      { label: 'Company Culture', type: 'textarea', value: 'We value autonomy, transparency, and fast iteration. Remote-first with quarterly offsites.' },
    ],
  },
  {
    icon: Bot,
    title: 'AI Agent Settings',
    desc: 'Configure how the autonomous recruiting agent operates.',
    fields: [
      { label: 'Auto-source candidates', type: 'toggle', value: true },
      { label: 'Auto-conduct AI interviews', type: 'toggle', value: true },
      { label: 'Auto-send outreach emails', type: 'toggle', value: false },
      { label: 'Max candidates per role', type: 'number', value: '50' },
      { label: 'Minimum AI match score', type: 'number', value: '75' },
    ],
  },
  {
    icon: Globe,
    title: 'Job Board Integrations',
    desc: 'Connect job boards for automatic posting.',
    integrations: [
      { name: 'LinkedIn', connected: true, logo: '🔗' },
      { name: 'Indeed', connected: true, logo: '🔍' },
      { name: 'Glassdoor', connected: false, logo: '🌐' },
      { name: 'Lever', connected: false, logo: '⚙️' },
    ],
  },
  {
    icon: Bell,
    title: 'Notifications',
    desc: 'Choose when to be notified by the AI agent.',
    fields: [
      { label: 'New candidates sourced', type: 'toggle', value: true },
      { label: 'Interview completed', type: 'toggle', value: true },
      { label: 'Shortlist updated', type: 'toggle', value: true },
      { label: 'Candidate replied to outreach', type: 'toggle', value: true },
    ],
  },
]

function Toggle({ defaultChecked }: { defaultChecked: boolean }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-9 h-5 bg-slate-200 peer-checked:bg-blue-500 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-blue-300" />
      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4 shadow-sm" />
    </label>
  )
}

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <main className="flex-1 p-6 max-w-3xl space-y-6">
        {sections.map(section => (
          <div key={section.title} className="card space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="p-2 bg-blue-50 rounded-lg">
                <section.icon size={16} className="text-blue-600" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-800">{section.title}</h2>
                <p className="text-xs text-slate-500">{section.desc}</p>
              </div>
            </div>

            {'fields' in section && section.fields && (
              <div className="space-y-4">
                {section.fields.map(field => (
                  <div key={field.label} className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">{field.label}</label>
                    {field.type === 'toggle' ? (
                      <Toggle defaultChecked={field.value} />
                    ) : field.type === 'select' ? (
                      <select className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-700">
                        {field.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        defaultValue={field.value}
                        rows={2}
                        className="w-80 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 resize-none"
                      />
                    ) : (
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="w-28 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {'integrations' in section && section.integrations && (
              <div className="grid grid-cols-2 gap-3">
                {section.integrations.map(int => (
                  <div key={int.name} className="flex items-center justify-between p-3 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{int.logo}</span>
                      <span className="text-sm font-medium text-slate-700">{int.name}</span>
                    </div>
                    <button className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                      int.connected
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-blue-600 text-white hover:bg-blue-500'
                    }`}>
                      {int.connected ? '✓ Connected' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* API Key */}
        <div className="card space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Key size={16} className="text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">API & Access</h2>
              <p className="text-xs text-slate-500">Manage API keys and team access.</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">API Key</p>
              <p className="text-xs text-slate-400 mt-0.5 font-mono">hireai_sk_••••••••••••4a9f</p>
            </div>
            <button className="px-3 py-1.5 text-xs border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
              Regenerate
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Team Members</p>
              <p className="text-xs text-slate-400">2 of 5 seats used</p>
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-500">
              <Users size={11} /> Invite Member
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
            Save Changes
          </button>
        </div>
      </main>
    </>
  )
}
