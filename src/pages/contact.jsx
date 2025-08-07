import './PageStyles.css'

export default function Contact() {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact Us</h1>
      <form className="form-container">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="5" placeholder="Your Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  )
}
