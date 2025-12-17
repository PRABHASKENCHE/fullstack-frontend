import React, { Component } from "react"
import { NavLink } from "react-router-dom"
import "./index.css"

class Navbar extends Component {
  onLogout = () => {
    localStorage.removeItem("token")
    window.location.replace("/login")
  }

  render() {
    const isLoggedIn = localStorage.getItem("token") !== null
    

    return (
      <nav className="navbar">
        <h1 className="logo">Snippet Pouch</h1>

        {isLoggedIn && (
          <div className="tab-container">
            <NavLink
              to="/home"
              className={({ isActive }) =>
                `tab-btn ${isActive ? "active" : ""}`
              }
            >
              Public Snippets
            </NavLink>

            <NavLink
              to="/my-snippets"
              className={({ isActive }) =>
                `tab-btn ${isActive ? "active" : ""}`
              }
            >
              My Snippets
            </NavLink>

            <NavLink
              to="/create-snippet"
              className={({ isActive }) =>
                `tab-btn create ${isActive ? "active" : ""}`
              }
            >
              + New Snippet
            </NavLink>
          </div>
        )}

        {isLoggedIn ? (
          <button className="nav-btn logout" onClick={this.onLogout}>
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="nav-btn login">
            Login
          </NavLink>
        )}
      </nav>
    )
  }
}

export default Navbar
