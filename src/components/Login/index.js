import {Component} from 'react'
import './index.css'
import Cookies from 'js-cookie'

class Login extends Component {
  state = {username: '', password: '', error: ''}

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const userDetails = {
      username,
      password,
    }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30})
      const {history} = this.props
      const token = Cookies.get('jwt_token')
      if (token !== undefined) {
        history.replace('/')
      }
    } else {
      this.setState({
        error: data.error_msg,
      })
    }
  }

  render() {
    console.log('Hi')
    const {username, password, error} = this.state

    return (
      <div className="login-bg-container">
        <form className="login-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
          <label htmlFor="username">USERNAME</label>
          <input
            type="text"
            placeholder="username"
            id="username"
            value={username}
            onChange={this.onChangeUsername}
          />
          <label htmlFor="password">PASSWORD</label>
          <input
            type="password"
            placeholder="password"
            id="password"
            value={password}
            onChange={this.onChangePassword}
          />
          <button type="submit" className="submit-button">
            Login
          </button>
          <p className="error">{error}</p>
        </form>
      </div>
    )
  }
}

export default Login
