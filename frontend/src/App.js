import ChatWindow from './components/Chatbot/ChatWindow';

function App() {
  return (
    <div>
      <h2 style={{ textAlign:'center', marginTop:'40px' }}>
        💊 Medication Chatbot — Test App
      </h2>
      <p style={{ textAlign:'center', color:'#666' }}>
        Click the 💊 button at bottom right to open chatbot
      </p>
      <ChatWindow userId="testuser123" />
    </div>
  );
}

export default App;