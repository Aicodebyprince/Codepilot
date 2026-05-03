import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send,
  Sparkles,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  Zap,
  Bug,
  Lightbulb,
  TestTube2,
  Gauge,
  BookOpen,
  Bot,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage, AI_RESPONSES } from '../data/mockData';
import { Theme, getThemeColors } from '../utils/themeConfig';

interface AIChatProps {
  initialMessages: ChatMessage[];
  theme: Theme;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  key: string;
  color: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  { id: 'explain', label: 'Explain', icon: Zap, key: 'explain', color: '#3b82f6' },
  { id: 'fix', label: 'Fix Bug', icon: Bug, key: 'fix', color: '#ef4444' },
  { id: 'improve', label: 'Improve', icon: Lightbulb, key: 'improve', color: '#f59e0b' },
  { id: 'tests', label: 'Tests', icon: TestTube2, key: 'tests', color: '#22c55e' },
  { id: 'optimize', label: 'Optimize', icon: Gauge, key: 'optimize', color: '#a855f7' },
  { id: 'document', label: 'Docs', icon: BookOpen, key: 'document', color: '#06b6d4' },
];

// ─── Code Block Renderer ─────────────────────────────────────────────────────
const CodeBlock: React.FC<{ code: string; lang?: string; theme: Theme }> = ({ code, lang, theme }) => {
  const c = getThemeColors(theme);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="my-2 rounded-md overflow-hidden" style={{ border: `1px solid ${c.border}` }}>
      {lang && (
        <div className="flex items-center justify-between px-3 py-1"
          style={{ background: theme === 'dark' ? '#0d1117' : '#e8e8e8' }}>
          <span className="text-[10px] font-mono" style={{ color: c.textMuted }}>{lang}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[10px] transition-opacity hover:opacity-80"
            style={{ color: c.textSecondary }}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}
      <pre
        className="p-3 overflow-x-auto text-xs font-mono leading-relaxed"
        style={{
          background: theme === 'dark' ? '#0d1117' : '#f5f5f5',
          color: theme === 'dark' ? '#e6edf3' : '#24292f',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
};

// ─── Message Content Renderer ─────────────────────────────────────────────────
const MessageContent: React.FC<{ content: string; theme: Theme }> = ({ content, theme }) => {
  const c = getThemeColors(theme);

  // Split by code blocks
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="text-xs leading-relaxed">
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          const lines = part.split('\n');
          const lang = lines[0].replace('```', '').trim() || undefined;
          const code = lines.slice(1, -1).join('\n');
          return <CodeBlock key={i} code={code} lang={lang} theme={theme} />;
        }

        // Handle inline formatting
        const segments = part.split(/(\*\*[^*]+\*\*|`[^`]+`|\n)/g);
        return (
          <span key={i}>
            {segments.map((seg, j) => {
              if (seg === '\n') return <br key={j} />;
              if (seg.startsWith('**') && seg.endsWith('**')) {
                return (
                  <strong key={j} style={{ color: c.textWhite, fontWeight: 600 }}>
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2) {
                return (
                  <code
                    key={j}
                    className="px-1 py-0.5 rounded text-[11px]"
                    style={{
                      background: theme === 'dark' ? '#0d1117' : '#e8e8e8',
                      color: theme === 'dark' ? '#e6edf3' : '#24292f',
                      fontFamily: 'monospace',
                    }}
                  >
                    {seg.slice(1, -1)}
                  </code>
                );
              }
              return <span key={j}>{seg}</span>;
            })}
          </span>
        );
      })}
    </div>
  );
};

// ─── Typing Indicator ─────────────────────────────────────────────────────────
const TypingDots: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  return (
    <div className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{ width: 6, height: 6, background: c.textMuted }}
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

// ─── Message Bubble ────────────────────────────────────────────────────────────
const MessageBubble: React.FC<{
  message: ChatMessage;
  streamedText?: string;
  isStreaming?: boolean;
  theme: Theme;
}> = ({ message, streamedText, isStreaming, theme }) => {
  const c = getThemeColors(theme);
  const isUser = message.role === 'user';
  const displayContent = isStreaming && streamedText !== undefined ? streamedText : message.content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{
          background: isUser
            ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
            : 'linear-gradient(135deg, #7c3aed, #9d4edd)',
        }}
      >
        {isUser ? <User className="w-3 h-3 text-white" /> : <Bot className="w-3 h-3 text-white" />}
      </div>

      {/* Bubble */}
      <div
        className="max-w-[82%] rounded-xl px-3 py-2.5"
        style={{
          background: isUser
            ? 'linear-gradient(135deg, #0078d4, #0063b1)'
            : c.bgSecondary,
          color: isUser ? '#ffffff' : c.textPrimary,
          border: isUser ? 'none' : `1px solid ${c.border}`,
        }}
      >
        <MessageContent content={displayContent} theme={theme} />

        {/* Streaming cursor */}
        {isStreaming && (
          <motion.span
            className="inline-block w-0.5 h-3 ml-0.5"
            style={{ background: c.textSecondary, verticalAlign: 'text-bottom' }}
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}

        {/* Timestamp */}
        <p
          className="text-[10px] mt-1.5"
          style={{ color: isUser ? 'rgba(255,255,255,0.55)' : c.textMuted }}
        >
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </motion.div>
  );
};

// ─── Main Chat ─────────────────────────────────────────────────────────────────
export const AIChat: React.FC<AIChatProps> = ({ initialMessages, theme }) => {
  const c = getThemeColors(theme);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamedText, setStreamedText] = useState('');
  const [showScrollDown, setShowScrollDown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const streamIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollToBottom = useCallback((smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  useEffect(() => {
    scrollToBottom(false);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleScroll = useCallback(() => {
    if (!messagesContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    setShowScrollDown(scrollHeight - scrollTop - clientHeight > 80);
  }, []);

  const getAIResponse = useCallback((userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes('explain') || lower.includes('what') || lower.includes('how')) return AI_RESPONSES.explain;
    if (lower.includes('fix') || lower.includes('bug') || lower.includes('error') || lower.includes('issue')) return AI_RESPONSES.fix;
    if (lower.includes('improve') || lower.includes('better') || lower.includes('suggest') || lower.includes('enhancement')) return AI_RESPONSES.improve;
    if (lower.includes('test') || lower.includes('unit') || lower.includes('spec')) return AI_RESPONSES.tests;
    if (lower.includes('optim') || lower.includes('perform') || lower.includes('speed') || lower.includes('faster')) return AI_RESPONSES.optimize;
    if (lower.includes('doc') || lower.includes('comment') || lower.includes('jsdoc')) return AI_RESPONSES.document;
    return AI_RESPONSES.default;
  }, []);

  const streamResponse = useCallback((messageId: string, fullText: string) => {
    setStreamingId(messageId);
    setStreamedText('');

    let i = 0;
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);

    streamIntervalRef.current = setInterval(() => {
      i += 2; // advance by 2 chars per tick for speed
      if (i <= fullText.length) {
        setStreamedText(fullText.slice(0, i));
      } else {
        if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
        setStreamingId(null);
        setStreamedText('');
      }
    }, 12);
  }, []);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    };
  }, []);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = getAIResponse(text);
    const thinkDelay = 800 + Math.random() * 600;

    setTimeout(() => {
      setIsTyping(false);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      streamResponse(aiMsg.id, responseText);
    }, thinkDelay);
  }, [isTyping, getAIResponse, streamResponse]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }, [input, sendMessage]);

  const handleClearChat = useCallback(() => {
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    setStreamingId(null);
    setStreamedText('');
    setIsTyping(false);
    setMessages([{
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: "Chat cleared! I'm ready to help. What would you like to work on?",
      timestamp: new Date(),
    }]);
  }, []);

  return (
    <div
      className="h-full flex flex-col"
      style={{ background: c.bg, borderLeft: `1px solid ${c.border}` }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
        style={{ background: c.bgSecondary, borderBottom: `1px solid ${c.border}` }}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #9d4edd)' }}>
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <h2 className="text-xs" style={{ color: c.textWhite, fontWeight: 600 }}>AI Assistant</h2>
            <p className="text-[10px]" style={{ color: c.textMuted }}>
              {streamingId ? '● Typing...' : isTyping ? '● Thinking...' : '● Ready'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Model badge */}
          <span className="px-2 py-0.5 rounded-full text-[10px]"
            style={{ background: 'rgba(124,58,237,0.15)', color: '#9d4edd', border: '1px solid rgba(124,58,237,0.3)' }}>
            GPT-4o
          </span>
          <button
            onClick={handleClearChat}
            title="Clear conversation"
            className="p-1.5 rounded transition-colors"
            style={{ color: c.textMuted }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = '#ef4444';
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = c.textMuted;
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className="flex flex-wrap gap-1 px-3 py-2 flex-shrink-0"
        style={{ borderBottom: `1px solid ${c.border}`, background: c.bgSecondary }}
      >
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => sendMessage(action.label + ' this code')}
              className="flex items-center gap-1 px-2 py-1 rounded text-[10px] transition-opacity"
              style={{
                background: `${action.color}18`,
                color: action.color,
                border: `1px solid ${action.color}30`,
              }}
            >
              <Icon className="w-2.5 h-2.5" />
              {action.label}
            </motion.button>
          );
        })}
      </div>

      {/* Messages */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-3 py-3 space-y-3 relative"
        onScroll={handleScroll}
        style={{ scrollbarWidth: 'thin', scrollbarColor: `${c.scrollbarThumb} transparent` }}
      >
        <AnimatePresence>
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              streamedText={streamingId === message.id ? streamedText : undefined}
              isStreaming={streamingId === message.id}
              theme={theme}
            />
          ))}
        </AnimatePresence>

        {/* Thinking indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-2"
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #9d4edd)' }}>
                <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="px-3 py-2.5 rounded-xl"
                style={{ background: c.bgSecondary, border: `1px solid ${c.border}` }}>
                <TypingDots theme={theme} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Scroll to bottom button */}
      <AnimatePresence>
        {showScrollDown && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-24 right-6 w-7 h-7 rounded-full flex items-center justify-center shadow-lg z-10"
            style={{ background: '#007acc', color: '#ffffff' }}
            onClick={() => scrollToBottom()}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div
        className="px-3 py-2.5 flex-shrink-0"
        style={{ borderTop: `1px solid ${c.border}`, background: c.bgSecondary }}
      >
        <div
          className="flex items-end gap-2 rounded-xl px-3 py-2"
          style={{
            background: c.bgInput,
            border: `1px solid ${c.border}`,
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your code..."
            rows={1}
            className="flex-1 bg-transparent resize-none outline-none text-xs leading-relaxed"
            style={{
              color: c.textPrimary,
              maxHeight: 80,
              scrollbarWidth: 'none',
            }}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = 'auto';
              el.style.height = Math.min(el.scrollHeight, 80) + 'px';
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-opacity"
            style={{
              background: input.trim() && !isTyping ? '#007acc' : c.bgTertiary,
              color: input.trim() && !isTyping ? '#ffffff' : c.textMuted,
            }}
          >
            <Send className="w-3.5 h-3.5" />
          </motion.button>
        </div>
        <p className="text-[10px] mt-1 text-center" style={{ color: c.textMuted }}>
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
};
