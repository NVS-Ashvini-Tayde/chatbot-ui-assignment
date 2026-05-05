import React from 'react'
import ChatBot from './components/ChatBot'

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-3xl w-full text-center space-y-8 z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight">
          Welcome to <span className="text-primary-600">Chat</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          I'm here to help you with any questions or assistance you need. 
          Click the chat button to start our conversation.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 text-left">
          {[
            { emoji: '💬', title: 'Instant Support', desc: 'Chat in real time with a helpful assistant that responds quickly and clearly.' },
            { emoji: '📱', title: 'Mobile Friendly', desc: 'A polished interface that works smoothly on phones, tablets, and desktop screens.' },
            { emoji: '⚡', title: 'Quick Responses', desc: 'Simulated typing and fast replies keep the chat feeling natural and helpful.' },
            { emoji: '✨', title: 'Sleek Interface', desc: 'Clean visuals and subtle motion make the experience comfortable to use.' }
          ].map((feature, i) => (
            <div key={i} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-primary-300 dark:hover:border-primary-600 transition-all">
              <p className="text-3xl mb-4">{feature.emoji}</p>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-lg">{feature.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The ChatBot Component */}
      <ChatBot />

    </div>
  )
}

export default App
