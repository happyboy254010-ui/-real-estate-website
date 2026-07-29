import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Paperclip, 
  Bot, 
  User as UserIcon, 
  Sparkles, 
  Check, 
  CheckCheck,
  FileText,
  Image as ImageIcon
} from 'lucide-react';
import { User, SupportMessage, ChatAttachment } from '../types';

interface LiveSupportChatProps {
  currentUser: User | null;
  isOpen: boolean;
  onToggleOpen: () => void;
  inquiryContextProperty?: any;
}

export const LiveSupportChat: React.FC<LiveSupportChatProps> = ({
  currentUser,
  isOpen,
  onToggleOpen,
  inquiryContextProperty
}) => {
  const [activeTab, setActiveTab] = useState<'concierge' | 'ai'>('concierge');
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initial load / fetch messages
  useEffect(() => {
    if (currentUser) {
      fetch(`/api/chat/messages?conversationId=${currentUser.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.messages && data.messages.length > 0) {
            setMessages(data.messages);
          } else {
            // Default welcome message
            setMessages([
              {
                id: 'welcome-1',
                conversationId: currentUser.id,
                senderId: 'owner-agent',
                senderName: 'CENTURY 2l Global Concierge',
                senderRole: 'owner',
                text: `Welcome to CENTURY 2l Global Luxury Concierge, ${currentUser.name}! How may our worldwide advisory network assist your acquisition journey today?`,
                createdAt: new Date().toISOString(),
                read: true
              }
            ]);
          }
        })
        .catch(() => {});
    } else {
      setMessages([
        {
          id: 'welcome-guest',
          conversationId: 'guest',
          senderId: 'owner-agent',
          senderName: 'CENTURY 2l Global Concierge',
          senderRole: 'owner',
          text: 'Greetings! Welcome to CENTURY 2l Global. Chat with our live luxury real estate advisory team or ask our AI assistant any property question.',
          createdAt: new Date().toISOString(),
          read: true
        }
      ]);
    }
  }, [currentUser]);

  // Handle context property inquiry
  useEffect(() => {
    if (inquiryContextProperty && isOpen) {
      const inquiryText = `Hello! I am interested in inquiring about "${inquiryContextProperty.title}" in ${inquiryContextProperty.city}, ${inquiryContextProperty.country} priced at $${inquiryContextProperty.price.toLocaleString()}.`;
      setInputText(inquiryText);
    }
  }, [inquiryContextProperty, isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && attachments.length === 0) return;

    const userMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      conversationId: currentUser?.id || 'guest',
      senderId: currentUser?.id || 'guest',
      senderName: currentUser?.name || 'Guest Explorer',
      senderRole: 'customer',
      text: inputText,
      attachments: [...attachments],
      createdAt: new Date().toISOString(),
      read: false
    };

    setMessages(prev => [...prev, userMsg]);
    const sentText = inputText;
    setInputText('');
    setAttachments([]);
    setIsTyping(true);

    // Save to API
    try {
      await fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userMsg)
      });
    } catch (err) {}

    // AI or Simulated Agent response
    setTimeout(async () => {
      setIsTyping(false);

      if (activeTab === 'ai') {
        // Call AI endpoint or generate AI advice
        try {
          const res = await fetch('/api/ai/property-insight', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ propertyId: inquiryContextProperty?.id || 'prop-101' })
          });
          const data = await res.json();

          const aiReply: SupportMessage = {
            id: `ai-${Date.now()}`,
            conversationId: currentUser?.id || 'guest',
            senderId: 'ai-advisor',
            senderName: 'CENTURY 2l AI Property Advisor',
            senderRole: 'ai',
            text: data.insight || `Based on market indices for luxury global acquisitions: "${sentText.slice(0, 30)}..." shows high appreciation potential and strong rental yields in primary metro areas.`,
            createdAt: new Date().toISOString(),
            read: true
          };
          setMessages(prev => [...prev, aiReply]);
        } catch {
          const fallbackReply: SupportMessage = {
            id: `ai-fb-${Date.now()}`,
            conversationId: currentUser?.id || 'guest',
            senderId: 'ai-advisor',
            senderName: 'CENTURY 2l AI Advisor',
            senderRole: 'ai',
            text: `Thank you for your inquiry. CENTURY 2l Global tracks luxury estates across 85+ countries with bespoke tax and residency advisory.`,
            createdAt: new Date().toISOString(),
            read: true
          };
          setMessages(prev => [...prev, fallbackReply]);
        }
      } else {
        // Live Concierge response
        const conciergeReply: SupportMessage = {
          id: `concierge-${Date.now()}`,
          conversationId: currentUser?.id || 'guest',
          senderId: 'owner-agent',
          senderName: 'Arthur Sterling (CENTURY 2l Concierge)',
          senderRole: 'owner',
          text: `Thank you for reaching out! Our senior advisory desk has received your message regarding: "${sentText.slice(0, 40)}...". An executive partner will connect with you shortly.`,
          createdAt: new Date().toISOString(),
          read: true
        };
        setMessages(prev => [...prev, conciergeReply]);
      }
    }, 1200);
  };

  const handleSimulateAttachment = (type: 'image' | 'pdf') => {
    const newAtt: ChatAttachment = {
      name: type === 'image' ? 'Estate_Photo_Scan.jpg' : 'Proof_of_Funds_Doc.pdf',
      url: '#',
      type
    };
    setAttachments(prev => [...prev, newAtt]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={onToggleOpen}
          className="group relative flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold px-4 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 ring-4 ring-amber-500/20"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
          <span className="text-xs font-serif tracking-wider uppercase hidden sm:inline font-extrabold">
            CENTURY 2l Concierge
          </span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full ring-2 ring-slate-900 animate-pulse" />
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="w-[360px] sm:w-[420px] h-[520px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white animate-fade-in">
          
          {/* Chat Header */}
          <div className="bg-slate-950 border-b border-slate-800 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white font-serif">
                  CENTURY 2l Global Assistance
                </h3>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>24/7 Global Concierge Active</span>
                </div>
              </div>
            </div>

            <button
              onClick={onToggleOpen}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 bg-slate-950/80 border-b border-slate-800 p-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('concierge')}
              className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === 'concierge' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Live Agent</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === 'ai' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>AI Advisor</span>
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map(msg => {
              const isUser = msg.senderRole === 'customer';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] text-slate-500 mb-1 px-1 font-mono">
                    {msg.senderName} • {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                      isUser
                        ? 'bg-amber-500 text-slate-950 rounded-br-none font-medium shadow-md'
                        : msg.senderRole === 'ai'
                        ? 'bg-blue-950/80 border border-blue-800/80 text-blue-100 rounded-bl-none'
                        : 'bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* Attachments rendering */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-slate-700/50 space-y-1">
                        {msg.attachments.map((att, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[10px] bg-slate-950/40 p-1.5 rounded text-amber-300">
                            {att.type === 'image' ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                            <span className="truncate">{att.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-[11px] italic bg-slate-800/50 p-2.5 rounded-2xl w-fit">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                <span>{activeTab === 'ai' ? 'AI Advisor analyzing property metrics...' : 'CENTURY 2l Concierge drafting response...'}</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Attachments Preview */}
          {attachments.length > 0 && (
            <div className="px-4 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 flex-wrap">
              {attachments.map((att, idx) => (
                <div key={idx} className="flex items-center gap-1 text-[10px] bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-full">
                  <span>{att.name}</span>
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-white" 
                    onClick={() => setAttachments(prev => prev.filter((_, i) => i !== idx))}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Chat Input Bar */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSimulateAttachment('image')}
              className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-xl transition-colors"
              title="Attach Document or Image"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={activeTab === 'ai' ? "Ask AI about ROI, neighborhood, or tax..." : "Type message for luxury concierge..."}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />

            <button
              type="submit"
              disabled={!inputText.trim() && attachments.length === 0}
              className="p-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
