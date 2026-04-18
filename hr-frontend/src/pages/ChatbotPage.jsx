import { useState } from 'react'
import { Send, MessageCircle } from 'lucide-react'
import { api } from '../api/apiClient'

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm the HR Recruitment Bot. I can help you query candidate information. Ask me about selected candidates, rejected candidates, scheduled interviews, or view all candidates!",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await api.sendChatbotQuery(input)
      const botMessage = {
        id: messages.length + 2,
        text: response.data.answer,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const suggestions = [
    'Show me all candidates',
    'How many candidates are selected?',
    'Who are the rejected candidates?',
    'Show scheduled interviews',
  ]

  const handleSuggestion = (suggestion) => {
    setInput(suggestion)
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto h-[80vh] flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-2 gradient-text">HR Chatbot</h1>
          <p className="text-slate-300">Ask questions about candidates and interview progress</p>
        </div>

        {/* Chat Container */}
        <div className="flex-1 card mb-6 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === 'user'
                    ? 'bg-indigo-500/30'
                    : 'bg-purple-500/30'
                }`}
              >
                {message.sender === 'user' ? (
                  <span className="text-indigo-300 text-xs font-bold">You</span>
                ) : (
                  <MessageCircle className="w-4 h-4 text-purple-300" />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`flex-1 max-w-xl px-4 py-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-indigo-500/20 border border-indigo-500/50 text-indigo-100'
                    : 'bg-purple-500/20 border border-purple-500/50 text-purple-100'
                }`}
              >
                <p className="text-sm break-words whitespace-pre-wrap">
                  {message.text}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user'
                      ? 'text-indigo-400/70'
                      : 'text-purple-400/70'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-purple-500/30">
                <MessageCircle className="w-4 h-4 text-purple-300 animate-pulse" />
              </div>
              <div className="bg-purple-500/20 border border-purple-500/50 px-4 py-3 rounded-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="mb-6">
            <p className="text-sm text-slate-400 mb-3">Try asking:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestion(suggestion)}
                  className="p-3 text-left text-sm rounded-lg bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600/50 hover:border-indigo-500/50 text-slate-300 transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="card flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about candidates, interviews, status..."
            disabled={loading}
            className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-primary p-3 rounded-lg disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </form>

        {/* Help Text */}
        <p className="mt-4 text-xs text-slate-500 text-center">
          You can ask about candidate status, interview progress, scheduling, and more.
        </p>
      </div>
    </div>
  )
}
