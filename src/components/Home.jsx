import { Link } from "react-router-dom";

function Home(params) {
    return (
        <section class="hero">
            <h1>Stories, tips and ideas</h1>
            <p>Welcome to my blog, where I share what I’m learning about web development and life.</p>
            <Link class="button" to="/blogs">Read the blog</Link>
        </section>
    )
}

export default Home;