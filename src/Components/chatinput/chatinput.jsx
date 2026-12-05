import React, { use } from "react"
import { useState } from "react"
import "./chatinput.css"


export const Chatinput = () => {

    const [input , setInput]= useState("")
  return (


     <div className="chat-input-container">

      <input
        type="text"
        placeholder="Ask anything..."
        value= {input}
        onChange={(e)  => setInput(e.target.value)}
      />

      <button>
        ↑
      </button>

    </div>
  )
}


export default Chatinput
