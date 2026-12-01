import { Link } from "react-router-dom"

function About(params) {
    return (
        <main class="container">
            <section>
                <h1>About me</h1>
                <div class="about-grid">
                    <div class="avatar"></div>
                        <div>
                        <p>Hi, I’m the author of this blog. I’m passionate about web development and enjoy sharing what I learn along the way.</p>
                        <p>On this blog you’ll find tutorials, tips and notes for beginners. My goal is to make learning to code simple and fun.</p>
                        <Link class="button" to="/contact">Say hello</Link>
                        </div>
                    </div>
            </section>
        </main>
    )
}

export default About