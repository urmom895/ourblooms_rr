import { Link } from 'react-router-dom'
import forgotImage from '../../assets/Forgot/Image.png'
 import '../../styles/Forgot.css'

function Forgot() {
  return (
    <main className="forgot-page">

      <div className="auth-image">
        <img src={forgotImage} alt="Pink peony flowers" />
      </div>

      <div className="auth-content">
        <h1 className="heading1">FORGOT PASSWORD?</h1>

        <p className="paragraph2">
          Enter your email and we'll send you a link to reset your password.
        </p>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>

          <div className="auth-field">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <button className="yellow-button" type="submit">
            • SEND RESET LINK
          </button>
        </form>

        <p className="auth-link">
          <Link to="/login">Back to Log In</Link>
        </p>
      </div>

    </main>
  )
}

export default Forgot