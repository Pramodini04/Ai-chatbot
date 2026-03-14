import { useState, useEffect, useRef } from 'react';
import { sendMessage, getChatHistory } from '../../services/chatbotService';
import { speakText } from './VoiceService';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import './chatbot.css';

const ChatWindow = ({ userId }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm your Medication Assistant 💊 Ask me about your prescriptions, dosage, side effects, or refills!" }
  ]);
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      setUnread(0);
    }
  }, [messages, open]);

  const handleSend = async (text) => {
    setMessages(prev => [...prev, { role: 'user', text }]);
    setLoading(true);
    try {
      const reply = await sendMessage(text, userId);
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
      if (!open) setUnread(n => n + 1);
      if (autoSpeak) speakText(reply);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, connection failed. Please try again.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="chatbot-wrapper">
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-left">
              <div className="chat-avatar-header">💊</div>
              <div>
                <div className="chat-title">Medication Assistant</div>
                <div className="chat-status"><span className="status-dot"></span> Online</div>
              </div>
            </div>
            <div className="chat-header-right">
              <label className="auto-speak-toggle">
                🔊
                <input type="checkbox" checked={autoSpeak} onChange={e => setAutoSpeak(e.target.checked)} />
                <span>Auto</span>
              </label>
              <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => <ChatMessage key={i} message={msg} />)}
            {loading && (
              <div className="typing-indicator">
                <div className="chat-avatar-sm">💊</div>
                <div className="typing-dots"><span></span><span></span><span></span></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <ChatInput onSend={handleSend} disabled={loading} />
        </div>
      )}

      <button className="chat-fab" onClick={() => { setOpen(!open); setUnread(0); }}>
        {open ? '✕' : '💊'}
        {!open && unread > 0 && <span className="unread-badge">{unread}</span>}
      </button>
    </div>
  );
};

export default ChatWindow;