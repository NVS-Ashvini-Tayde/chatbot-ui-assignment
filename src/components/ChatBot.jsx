import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minus, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';

const BotResponses = [
  "Sure, I can help with that. What would you like to do next?",
  "I found that information for you. Let me know if you'd like more details.",
  "Absolutely — I'm happy to help. What else can I answer?",
  "I can assist with account questions, product info, or general support.",
  "Thanks for your message. I'm here to make this easy for you.",
  "Got it. I'll do my best to help with any follow-up request.",
  "If you want, I can walk you through the next steps.",
  "That's a great question! Let me look into that for you.",
  "I understand what you're looking for. Here's what I can suggest...",
  "Perfect! I can definitely assist you with that.",
  "Let me help you with that right away.",
  "I'm here to help! What do you need assistance with?",
  "That makes sense. I can guide you through this process.",
  "Excellent question! I have some information that might help.",
  "I'd be happy to help you with that. Let's get started!",
  "Thanks for reaching out! I'm here to support you.",
  "I can help with that. Is there anything specific you'd like to know?",
  "Great! Let me provide you with the information you need.",
  "I'm on it! Let me find the best solution for you.",
  "Absolutely! I'm here to make things easier for you.",
  "I can definitely assist you with that request.",
  "Let me help you resolve this quickly and efficiently.",
  "That's something I can help you with right now.",
  "I'm ready to assist! What would you like to explore first?",
  "Perfect timing! I'm here to help with exactly that."
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm here to help you with anything you need.", isBot: true, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      text: inputValue,
      isBot: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const randomResponse = BotResponses[Math.floor(Math.random() * BotResponses.length)];
      const botResponse = {
        text: randomResponse,
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className=" w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800"
          >
            {/* Header */}
            <div className="bg-primary-600 p-4 text-white flex justify-between items-center shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Support Assistant</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-[10px] text-primary-100">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-white/10 rounded transition-colors">
                  <Minus size={18} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 chat-scrollbar bg-slate-50 dark:bg-slate-950/50">
              {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} isBot={msg.isBot} />
              ))}
              {isTyping && (
                <div className="flex justify-start mb-4">
                  <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-primary-500/50 transition-all">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  className="flex-1 bg-transparent border-none outline-none py-2 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className={`p-2 rounded-full transition-all ${
                    inputValue.trim() 
                      ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md' 
                      : 'text-slate-400'
                  }`}
                >
                  <Send size={18} />
                </button>
              </div>
                          </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-colors ${
          isOpen ? 'bg-slate-800 text-white' : 'bg-primary-600 text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} className="animate-bounce-subtle" />}
      </motion.button>
    </div>
  );
};

export default ChatBot;
