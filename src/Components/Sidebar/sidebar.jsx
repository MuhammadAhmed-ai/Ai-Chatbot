import React from 'react'
import "./sidebar.css"

const Sidebar = () => {
  return (
    <div className='sidebar'>

        <div className="sidebar-header">
            <h2>Your Ai Assitant</h2>
            <button>+</button>
        </div>

        <div className="sidebar-content">
            <h2>Recent chatts</h2>

            <div className="chat-item">
                <p>New conversation</p>

            </div>

        </div>

        <div  className="sidebar-footer">
            <p>Powered By Gemini</p>
        </div>

    </div>
  )
}

export default Sidebar