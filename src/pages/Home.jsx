import Hero from '../components/Hero'
import BlogCard from '../components/BlogCard'

function Home() {
  return (
    <>
      <Hero />
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '2rem' }}>
        <BlogCard title="How to Learn React Fast" summary="Learn how to master React with these tips..." />
        <BlogCard title="5 CSS Tricks for Beginners" summary="Style your websites better with these CSS hacks..." />
        <BlogCard title="What is Vite?" summary="Discover the benefits of using Vite in your projects..." />
      </div>
    </>
  )
}

export default Home
