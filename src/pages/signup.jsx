import './PageStyles.css'

export default function SignUp() {
  return (
    <div className="page-container">
      <h1 className="page-title">Sign Up</h1>
      <form className="form-container">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Create Account</button>
      </form>
    </div>
  )
}
