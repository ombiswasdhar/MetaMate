import React, { useState } from 'react';
import { X, Send, Paperclip, Smile, ShieldCheck, User } from 'lucide-react';

export default function ChatDrawer({ isOpen, onClose, targetMember, currentUser }) {
  if (!isOpen || !targetMember) return null;

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'them',
      text: `Hello ${currentUser?.firstname || 'friend'}! Thanks for connecting on MettaMate. How can I help you today?`,
      time: '10:30 AM'
    }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'me',
      text: inputMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    // Simulated quick reply from the community member
    setTimeout(() => {
      const replyMsg = {
        id: Date.now() + 1,
        sender: 'them',
        text: `Great to hear from you! I would be delighted to guide you on this. Let's schedule a 30-min Google Meet session this weekend.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-250 border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={targetMember.photothumb1 || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'}
                alt={targetMember.firstname}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500/20"
              />
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-white ${targetMember.isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-tight">
                {targetMember.firstname} {targetMember.lastname}
              </h4>
              <p className="text-[11px] text-slate-500 truncate max-w-[200px]">
                {targetMember.profession}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-white">
          <div className="text-center my-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-slate-200/70 text-slate-600">
              End-to-End Encrypted Community Chat
            </span>
          </div>

          {messages.map((m) => {
            const isMe = m.sender === 'me';
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    isMe
                      ? 'bg-blue-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {m.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* Message Input Box */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Message ${targetMember.firstname}...`}
            className="flex-1 text-xs sm:text-sm px-4 py-2.5 bg-slate-100 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 transition-all shadow-sm"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

