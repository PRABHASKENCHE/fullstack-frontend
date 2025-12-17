import { Component } from "react"
import { Link, Navigate } from "react-router-dom"
import "./index.css"

class Login extends Component {
  state = { email: "", password: "", errormsg: "", isLoggedIn: false }

  onSubmitLogin = async e => {
    e.preventDefault()
    const { email, password } = this.state

    try {
      const response = await fetch("https://fullstack-project-6dnk.onrender.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem("token", data.token)
        this.setState({ isLoggedIn: true })
      } else {
        this.setState({ errormsg: data.error || "Invalid credentials" })
      }
    } catch {
      this.setState({ errormsg: "Server not reachable" })
    }
  }

  render() {
    if (this.state.isLoggedIn || localStorage.getItem("token")) {
      return <Navigate to="/home" replace />
    }

    return (
      <form onSubmit={this.onSubmitLogin}>
        <h1>Login</h1>

        <input
          type="email"
          required
          onChange={e => this.setState({ email: e.target.value })}
        />

        <input
          type="password"
          required
          onChange={e => this.setState({ password: e.target.value })}
        />

        <button>Login</button>

        {this.state.errormsg && <p>{this.state.errormsg}</p>}

        <Link to="/register">Register</Link>
      </form>
    )
  }
}

export default Login
