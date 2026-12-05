
import React from "react";
import Chatinput from "../chatinput/chatinput.jsx";
import "./ChatWindow.css";

const Chatwindow = () => {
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

      <div className="chat-input-wrapper">
        <Chatinput />
      </div>

    </div>
  );
};

export default Chatwindow;
