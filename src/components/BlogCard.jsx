import './BlogCard.css'

function BlogCard({ title, summary }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{summary}</p>
      <button>Read More</button>
    </div>
  )
}

export default BlogCard
