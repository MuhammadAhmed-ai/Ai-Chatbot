import React, { useState } from "react";
import Chatinput from "../chatinput/chatinput.jsx";
import Message from "../Message/message.jsx";
import "./ChatWindow.css";


const Chatwindow = () => {

  // Initially messages ka empty array create kar rahe hain
  const [messages, setMessages] = useState([]);

  // Child (Chatinput) se message receive hota hai
  const handleSendMessage = (text) => {

    // User ke message ka object create kar rahe hain
    const newMessage = {
      message: text,      // User ka actual typed message
      sender: "user"      // Message bhejne wala user hai
    };

    // Purane messages ko preserve karke naya message add kar rahe hain
    setMessages([...messages, newMessage]);

  };

  return (
    <div className="chat-window">

      <div className="chat-header">
        <h2>Your AI Assistant</h2>
        <p>Powered by Google Gemini</p>
      </div>

      <div className="welcome-screen">
        <h1>How can I help you today?</h1>
        <p>Ask anything and let's explore together.</p>
      </div>

      <div className="messages-container">
        {messages.map((mess, index) => (
          <Message
          key={index}
          message={mess.message}
          sender= {mess.sender}
          />

        ))}
      </div>

      <div className="chat-input-wrapper">
        {/* Parent ka function child ko prop ke through de rahe hain */}
        <Chatinput onSend={handleSendMessage} />
      </div>

    </div>
  );
};

export default Chatwindow;
