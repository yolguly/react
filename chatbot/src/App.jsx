import { useState } from 'react'
import { ChatInput } from './components/ChatInput.jsx'
import { clearInputField, focusInputField } from './functions/utils.jsx';
import ChatMessages from './components/ChatMessages.jsx'
import './App.css'

export function Button({ id, className, label, onClick }) {
  return <button id={id} className={className} onClick={onClick}>{label}</button>;
}

export function TextField({ name, id, placeholder, size, type, className, onKeyDown, onChange, value }) {
  return <input name={name} id={id} placeholder={placeholder} size={size} type={type} className={className} onKeyDown={onKeyDown} onChange={onChange} value={value} />;
}



function App() {
  const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  )
}

export default App
