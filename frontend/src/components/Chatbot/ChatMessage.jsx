import { useState } from 'react';
import { speakText, stopSpeaking, isTTSSupported } from './VoiceService';

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (isSpeaking) { stopSpeaking(); setIsSpeaking(false); }
    else { setIsSpeaking(true); speakText(message.text, () => setIsSpeaking(false)); }
  };

  return (
    <div style={{ display:'flex', justifyContent: isUser ? 'flex-end':'flex-start', alignItems:'flex-end', gap:'8px', margin:'6px 10px' }}>
      {!isUser && (
        <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'linear-gradient(135deg,#1a73e8,#0d47a1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', flexShrink:0 }}>💊</div>
      )}
      <div style={{ maxWidth:'72%', padding:'10px 14px', borderRadius: isUser ? '18px 18px 4px 18px':'18px 18px 18px 4px', background: isUser ? 'linear-gradient(135deg,#1a73e8,#1558b0)':'#f1f3f4', color: isUser ? '#fff':'#202124', fontSize:'14px', lineHeight:'1.5', boxShadow: isUser ? '0 2px 8px rgba(26,115,232,0.3)':'0 1px 4px rgba(0,0,0,0.1)' }}>
        <p style={{ margin:0 }}>{message.text}</p>
        {!isUser && isTTSSupported() && (
          <button onClick={handleSpeak} style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'8px', background: isSpeaking ? '#fce8e6':'#e8f0fe', border:'none', borderRadius:'12px', padding:'3px 10px', cursor:'pointer', fontSize:'11px', color: isSpeaking ? '#c5221f':'#1a73e8', fontWeight:'500' }}>
            {isSpeaking ? '⏹ Stop' : '🔊 Read Aloud'}
          </button>
        )}
      </div>
      {isUser && (
        <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:'linear-gradient(135deg,#34a853,#137333)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', flexShrink:0 }}>👤</div>
      )}
    </div>
  );
};

export default ChatMessage;