import { Component } from "react"
import { Link, Navigate } from "react-router-dom"
import "./index.css"

class Register extends Component {
  state = {
    username: "",
    email: "",
    password: "",
    errormsg: "",
    isRegistered: false,
  }

  onChangeUsername = e => this.setState({ username: e.target.value })
  onChangeEmail = e => this.setState({ email: e.target.value })
  onChangePassword = e => this.setState({ password: e.target.value })

  onSubmitRegister = async e => {
    e.preventDefault()
    const { username, email, password } = this.state

    try {
      const response = await fetch("https://fullstack-project-6dnk.onrender.com/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      })

      if (response.ok) {
        this.setState({ isRegistered: true })
        window.location.reload()
      } else {
        this.setState({ errormsg: "User already exists" })
      }
    } catch {
      this.setState({ errormsg: "Server not reachable" })
    }
  }

  render() {
    if (this.state.isRegistered) {
      return <Navigate to="/login" replace />
    }

    return (
      <div className="register-container">
        <form onSubmit={this.onSubmitRegister}>
          <h1>Register</h1>

          <input placeholder="Username"
            value={this.state.username}
            onChange={this.onChangeUsername}
            required
          />

          <input type="email" placeholder="Email"
            value={this.state.email}
            onChange={this.onChangeEmail}
            required
          />

          <input type="password" placeholder="Password"
            value={this.state.password}
            onChange={this.onChangePassword}
            required
          />

          <button type="submit">Register</button>

          {this.state.errormsg && <p className="error-msg">{this.state.errormsg}</p>}

          <p>
            Already registered? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    )
  }
}

export default Register
