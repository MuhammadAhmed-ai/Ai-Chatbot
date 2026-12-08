import React, { use } from "react"
import { useState } from "react"
import "./chatinput.css"


export const Chatinput = ({onSend}) => {

    const [input , setInput]= useState("")

    const inputHandler = ()=>{
        onSend(input)
    }
  return (


     <div className="chat-input-container">

      <input
        type="text"
        placeholder="Ask anything..."
        value= {input}
        onChange={(e)  => setInput(e.target.value)}
      />

      <button onClick={inputHandler}>
        ↑
      </button>

    </div>
  )
}


export default Chatinput
