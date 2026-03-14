export const startListening = (onResult, onError) => {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    onError('Voice not supported. Use Chrome.');
    return null;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.onresult = (e) => onResult(e.results[0][0].transcript);
  recognition.onerror = (e) => onError(`Voice error: ${e.error}`);
  recognition.start();
  return recognition;
};

export const stopListening = (r) => r && r.stop();

export const speakText = (text, onEnd) => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = 0.92; u.pitch = 1; u.volume = 1;
  const setVoice = () => {
    const v = window.speechSynthesis.getVoices().find(v => v.name.includes('Google US English') || v.lang === 'en-US');
    if (v) u.voice = v;
  };
  window.speechSynthesis.getVoices().length ? setVoice() : (window.speechSynthesis.onvoiceschanged = setVoice);
  u.onend = () => onEnd && onEnd();
  window.speechSynthesis.speak(u);
};

export const stopSpeaking = () => window.speechSynthesis.cancel();
export const isSpeechSupported = () => ('webkitSpeechRecognition' in window) || ('SpeechRecognition' in window);
export const isTTSSupported = () => 'speechSynthesis' in window;