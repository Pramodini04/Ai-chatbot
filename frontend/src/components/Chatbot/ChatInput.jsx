import { useState, useRef } from 'react';
import { startListening, stopListening, isSpeechSupported } from './VoiceService';

const ChatInput = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText('');
  };

  const handleMic = () => {
    if (isListening) {
      stopListening(recognitionRef.current);
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current = startListening(
        (transcript) => { setText(transcript); setIsListening(false); },
        (error) => { alert(error); setIsListening(false); }
      );
    }
  };

  return (
    <div style={{ display:'flex', alignItems:'center', padding:'10px 12px', borderTop:'1px solid #e8eaed', gap:'8px', background:'#fff', borderRadius:'0 0 16px 16px' }}>
      {isSpeechSupported() && (
        <button onClick={handleMic} disabled={disabled} style={{ width:'38px', height:'38px', borderRadius:'50%', border:'none', background: isListening ? 'linear-gradient(135deg,#ea4335,#c5221f)':'linear-gradient(135deg,#34a853,#137333)', color:'white', fontSize:'16px', cursor:'pointer', flexShrink:0, animation: isListening ? 'micPulse 1.2s infinite':'none' }}>
          {isListening ? '⏹' : '🎤'}
        </button>
      )}
      <input value={text} onChange={e => setText(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder={isListening ? '🎤 Listening...' : 'Ask about medications...'} disabled={disabled}
        style={{ flex:1, padding:'9px 14px', borderRadius:'20px', border:`1.5px solid ${isListening ? '#ea4335':'#dadce0'}`, fontSize:'14px', outline:'none', background: isListening ? '#fff8f7':'#f8f9fa' }} />
      <button onClick={handleSend} disabled={disabled || !text.trim()} style={{ width:'38px', height:'38px', borderRadius:'50%', border:'none', background: text.trim() && !disabled ? 'linear-gradient(135deg,#1a73e8,#1558b0)':'#e8eaed', color: text.trim() && !disabled ? 'white':'#9aa0a6', cursor: text.trim() && !disabled ? 'pointer':'not-allowed', fontSize:'16px' }}>➤</button>
    </div>
  );
};

export default ChatInput;