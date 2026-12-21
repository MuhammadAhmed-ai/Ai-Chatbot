import React from "react"
import { useState } from "react"
import "./chatinput.css"


export const Chatinput = ({onSend}) => {  // onsend is a prob jo cht window sai aya hai

    const [input , setInput]= useState("")

    const inputHandler = ()=>{
      if(!input.trim()){
        return
      }
        onSend(input);
        setInput("");
    }
  return (


     <div className="chat-input-container">

      <input

      onKeyDown={(e)=>{
        if(e.key === "Enter"){
          inputHandler()
        }
      }}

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
