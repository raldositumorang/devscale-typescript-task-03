import { createFileRoute } from '@tanstack/react-router'
import { useChat } from '@anvia/react'
import { useState } from 'react'

export const Route = createFileRoute('/',)({
    component: Home
  })

function Home() {
  const [input, setInput] = useState('')
  const { send, messages } = useChat({
    endpoint: 'http://localhost:8000/chat',
  })

  const handleSubmit = () => {
    send(input)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-4 md:p-6">
      <div className="mx-auto flex h-[calc(100vh-2rem)] max-w-3xl flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl">
        <header className="border-b border-white/10 px-6 py-5">
          <h1 className="text-xl font-semibold text-white">AI Assistant</h1>
          <p className="text-sm text-slate-300">Apa yang ingin Anda tanyakan?</p>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5 sm:px-6">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-center text-sm text-slate-200">
                Halo! Mulai percakapan dengan pertanyaan Anda.
              </div>
            </div>
          ) : (
            messages.map((message) =>
              message.parts.map((p) =>
                p.type === 'text' ? (
                  <div
                    key={p.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                        message.role === 'user'
                          ? 'bg-cyan-500 text-white'
                          : 'bg-white/90 text-slate-800'
                      }`}
                    >
                      {p.text}
                    </div>
                  </div>
                ) : null
              )
            )
          )}
        </div>

        <div className="border-t border-white/10 p-4 sm:p-6">
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2">
            <input
              value={input}
              type="text"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ketik pesan..."
              className="flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-slate-400"
            />
            <button
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-400"
              onClick={handleSubmit}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
