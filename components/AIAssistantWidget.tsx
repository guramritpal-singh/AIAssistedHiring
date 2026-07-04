'use client'

import { useEffect, useRef, useState } from 'react'
import { Sparkles, X, Send } from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  text: string
}

const INITIAL_MESSAGE: Message = {
  role: 'assistant',
  text: "Hi! I'm your HireAI assistant. Ask me about jobs, candidates, interviews, or hiring workflow.",
}

const CANNED_REPLIES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ['candidate', 'candidates', 'pipeline'],
    reply: 'You currently have 48 candidates in the pipeline. Want me to pull up the top matches on the Pipeline page?',
  },
  {
    keywords: ['job', 'jobs', 'role', 'position'],
    reply: 'There are 5 active job postings. I can help you draft a new posting or review pipeline stages on the Jobs page.',
  },
  {
    keywords: ['interview', 'interviews'],
    reply: '12 interviews are scheduled, with 2 AI-led interviews in progress. Head to the Interviews page for scorecards.',
  },
  {
    keywords: ['shortlist'],
    reply: 'Your shortlist is ranked by AI match score. The top candidate this week has a 95% match.',
  },
  {
    keywords: ['outreach', 'email', 'message'],
    reply: 'I can help personalize outreach messages. Check the Outreach page to compose one with AI-suggested tone and key points.',
  },
  {
    keywords: ['hello', 'hi', 'hey'],
    reply: 'Hello! How can I help with your hiring workflow today?',
  },
]

function getCannedReply(input: string): string {
  const lower = input.toLowerCase()
  const match = CANNED_REPLIES.find(({ keywords }) => keywords.some((k) => lower.includes(k)))
  if (match) return match.reply
  return "I'm still learning — that's a mock response for now. Try asking about jobs, candidates, interviews, or outreach."
}

export default function AIAssistantWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  function handleSend() {
    const trimmed = input.trim()
    if (!trimmed) return

    const userMessage: Message = { role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setInput('')

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', text: getCannedReply(trimmed) }])
    }, 500)
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-[28rem] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-blue-400" />
              <span className="font-semibold text-sm">HireAI Assistant</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-snug ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 p-3 border-t border-slate-200 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about candidates, jobs..."
              className="flex-1 bg-slate-100 rounded-lg px-3 py-2 text-xs outline-none placeholder:text-slate-400"
            />
            <button
              onClick={handleSend}
              className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>
    </>
  )
}
