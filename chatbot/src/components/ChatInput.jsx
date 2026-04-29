import { useState } from 'react';
import * as ChatbotModule from 'supersimpledev/chatbot'
import { clearInputField, focusInputField } from '../functions/utils.jsx';
import './ChatInput.css'
// import './ChatInput.css'

function TextField({ name, id, placeholder, size, type, className, onKeyDown, onChange, value }) {
  return <input name={name} id={id} placeholder={placeholder} size={size} type={type} className={className} onKeyDown={onKeyDown} onChange={onChange} value={value} />;
}

function Button({ id, className, label, onClick }) {
  return <button id={id} className={className} onClick={onClick}>{label}</button>;
}

export function ChatInput({ chatMessages, setChatMessages }) {

  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        id: crypto.randomUUID(),
        message: inputText,
        sender: "User1"
      }
    ];

    setChatMessages(newChatMessages);
    setInputText('');

    const response = await ChatbotModule.default.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        id: crypto.randomUUID(),
        message: response,
        sender: "User2"
      }
    ]);

  }

  return (
    <div className="chat-input-container">
      <TextField
        name="chatInput"
        id="chatInput"
        className="chat-input"
        placeholder="send a message to a chatBox ..."
        size="30"
        type="text"
        value={inputText}
        onChange={saveInputText}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            sendMessage();
            focusInputField();
            clearInputField();
          }
        }}
      />
      <Button
        label="Send"
        onClick={sendMessage}
        className="chat-button"
      />
    </div>
  );
}