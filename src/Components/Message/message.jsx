// import React from "react";
import "./Message.css";


import React from 'react'

const Message = ({message , sender}) => {
  return (
    <div className={`message ${sender}`}>
        <div  className="message-avatar">
            {sender === "user" ? "User" : "AI"}
        </div>
        <div className="message-content">
            <p>{message}</p>
        </div>
    </div>

  )
}

export default Message