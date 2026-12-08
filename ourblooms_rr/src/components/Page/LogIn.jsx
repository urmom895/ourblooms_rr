import { Link } from 'react-router-dom'
import loginImage from '../../assets/LogIn/Image.png'
import '../../styles/LogIn.css'

function LogIn() {
  return (
    <main className="login-page">

      <div className="auth-image">
        <img src={loginImage} alt="White lily flowers" />
      </div>

      <div className="auth-content">
        <h1 className="heading1">LOG IN</h1>

        <p className="paragraph2">
          Welcome back! Log in to your account.
        </p>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>

          <div className="auth-field">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>

          <button className="yellow-button" type="submit">
            • LOG IN
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot-password">Forgot your password?</Link>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>

    </main>
  )
}

export default LogIn