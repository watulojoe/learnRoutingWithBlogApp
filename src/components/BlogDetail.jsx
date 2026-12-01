import { Link } from "react-router-dom"


function BlogDetail({blog, onDelete}) {
    return (
        <main class="container">
            <article class="article">
                <Link to="/blogs">← Back to all blogs</Link>
                <br/>
                <span class="tag">user id - {blog.userId}</span><br/>
                <span class="tag">id - {blog.id}</span>
                <h1>{blog.title}</h1>
                <p class="meta">By The Author · Nov 20, 2026 · 5 min read</p>

            
                <p>{blog.body}</p>
                <button onClick={() => onDelete(blog.id)}>Delete</button>
            </article>
        </main>
    )
}

export default BlogDetail