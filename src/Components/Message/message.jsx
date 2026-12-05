import React from "react";
import "./Message.css";


import React from 'react'

const Message = ({Message , sender}) => {
  return (
    <div className={`message ${sender}`}>
        <div  className="message-avatar">
            {sender === "user" ? "U" : "AI"}
        </div>
        <div className="message-content">
            <p>{Message}</p>
        </div>
    </div>

  )
}

export default Message