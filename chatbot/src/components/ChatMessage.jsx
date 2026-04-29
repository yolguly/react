import user1ProfileImage from '../assets/user1.png';
import user2ProfileImage from '../assets/user2.png';
import './ChatMessage.css';

export function ChatMessage({ message, sender }) {
  const avatar = sender === "User1" ? user1ProfileImage : user2ProfileImage;
  return (
    <div className={
      sender === "User1"
        ? "chat-message-user"
        : "chat-message-robot"
    }>
      {sender === "User2" && (
        <img src={avatar} alt={`${sender} Avatar`} className="chat-message-profile" />
      )}
      <p className="chat-message-text">{message}</p>
      {sender === "User1" && (
        <img src={avatar} alt={`${sender} Avatar`} className="chat-message-profile" />
      )}
    </div>
  );
}