
import Blog from "./Blog"

function BlogList({blogs, getBlog, deleteBlog}) {


    return (
        <main className="container">
            <section>
                <h1>All blog posts</h1>
                <p>Browse everything I’ve written so far.</p>

                {blogs.map((blog) => (
                    <Blog id={blog.id} deleteBlog={deleteBlog} blog={blog} getBlog={getBlog}/>
                ))}
            </section>   
        </main>
    )
}

export default BlogList