import  Sidebar  from "./Components/Sidebar/sidebar.jsx"
import Chatwindow from "./Components/chatwindow/chatwindow.jsx"
import React from 'react'
import "./App.css"
import "./index.css"


const App = () => {
  console.log("Ali Raza")
  return (
   <div className="app">
      <Sidebar />
      <Chatwindow />
      
    </div>
  )
}

export default App