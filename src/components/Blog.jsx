import { useState } from "react"
import { Link, Routes, Route } from "react-router-dom"
import BlogDetail from "./BlogDetail"


function Blog({blog, getBlog, deleteBlog}) {

    return (
        <>
            <Link to={`/blogs/${blog.id}`}>
            <div className="posts" onClick={() => getBlog(blog)} >
                <article className="post">
                    <div className="thumb"></div>
                    <div className="body">
                        {/* <span className="tag">Web</span> */}
                        <h3>{blog.title}</h3>
                        <p>{blog.body}</p>
                        <span className="meta">Nov 20, 2026 · 5 min read</span>
                    </div>
                </article>
            </div>
            </Link>
            
        </>
    )
}

export default Blog