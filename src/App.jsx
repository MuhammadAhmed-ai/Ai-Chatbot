import  Sidebar  from "./Components/Sidebar/sidebar.jsx"
import Chatwindow from "./Components/chatwindow/chatwindow.jsx"
import React from 'react'
import { useState } from "react"
import "./App.css"
import "./index.css"


const App = () => {
  console.log("Ali Raza")

  const [newChatSignal, setNewChatSignal] = useState(0);




  const newchatHandler = ()=>{
    console.log("New chat is received")
    setNewChatSignal((prev)=> prev +1)
  }

  return (
   <div className="app">
      <Sidebar onNewChat={newchatHandler} />
      <Chatwindow newChatSignal={newChatSignal} />
      
    </div>
  )
}

export default App