import React, { useState , useEffect } from "react";
import Chatinput from "../chatinput/chatinput.jsx";
import Message from "../Message/message.jsx";
import "./ChatWindow.css";
// import { useEffect } from "react";

const Chatwindow = ({ newChatSignal}) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [multipleChats , setmultipleChats] = useState([])
  const [activechatid , setActiechatid]= useState([])
  const [activeChatId, setActiveChatId] = useState(null);


  // const handleclearChat = ()=>{
  //   setMessages([])
  //   // onNewChat(handleclearChat)

  // }

  useEffect(()=>{
    setMessages([]),
    setLoading(false)
  }, [newChatSignal])

// - useEffect component mein side effects handle karta hai.
// - [newChatSignal] dependency array hai.
// - Jab signal change hota hai, effect dobara run hota hai.
// - setMessages([]) purani conversation clear karta hai.
// - setLoading(false) typing indicator band karta hai.


  const handleSendMessage = (text) => {  // text mai user ka mess ata hai
    setLoading(true);

    const newMessage = {
      message: text,
      sender: "user"
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]);


    const newChat = {
      id: Date.now(),   //date.now is liye use kra bec yeh milisecond mai time chnag ekrt ahai or chat ko new id milego issay
      title: "React Setup",
      messages: []
    }

    setmultipleChats((prevChats)=>[
      ...prevChats,
      newChat
    ])

  };



  const createnewChat = ()=>{
     const newChat = {
      id: Date.now(),   //date.now is liye use kra bec yeh milisecond mai time chnag ekrt ahai or chat ko new id milego issay
      title: "React Setup",
      messages: []
    }

    setmultipleChats((prevChats)=>[
      ...prevChats,
      newChat
    ])


    setActiechatid(newChat.id)
    setMessages([])

  }

  return (
    <div className="chat-window">

      {/* Header */}
      <div className="chat-header">
        <h2>Your AI Assistant</h2>
        <p>Powered by Google Gemini</p>
      </div>

      {/* Chat Body */}
      <div className="chat-body">

        {messages.length === 0 && (
          <div className="welcome-screen">
            <h1>How can I help you today?</h1>
            <p>Ask anything and let's explore together.</p>
          </div>
        )}

        {/* Messages */}
        <div className="messages-container">
          {messages.map((mess, index) => (
            <Message
              key={index}
              message={mess.message}
              sender={mess.sender}
            />
          ))}
        </div>

        {/* Typing Indicator */}
        {loading && (
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 15px",
            marginLeft: "48px"
          }}>
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "50%",
                  backgroundColor: "#4ade80",
                  display: "block",
                  animation: "typingBounce 1s infinite ease-in-out",
                  animationDelay: `${dot * 0.2}s`
                }}
              />
            ))}
          </div>
        )}

      </div>

      {/* Bottom Input */}
      <div className="chat-input-wrapper">
        <Chatinput onSend={handleSendMessage} />
      </div>

    </div>
  );
};

export default Chatwindow;
