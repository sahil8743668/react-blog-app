import './PageStyles.css'

export default function Login() {
  return (
    <div className="page-container">
      <h1 className="page-title">Login</h1>
      <form className="form-container">
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
