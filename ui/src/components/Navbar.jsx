import React from 'react'

const Navbar = ({setPage}) => {
  return (
    <nav className="flex gap-4 mb-6">
      <button className="btn" onClick={() => setPage("dashboard")}>Dashboard</button>
      <button className="btn" onClick={() => setPage("history")}>History</button>
      <button className="btn" onClick={() => setPage("settings")}>Settings</button>
      <button className="btn" onClick={() => setPage("tutorial")}>Tutorial</button>
    </nav>
  )
}

export default Navbar