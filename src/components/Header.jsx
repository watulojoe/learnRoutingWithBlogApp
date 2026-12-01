import { Link } from "react-router-dom"


function Header(params) {

    return (
        <header>
            <div class="container">
                <nav>
                    <span class="logo"><Link to="/">MyBlog</Link></span>
                    <ul>
                    <li><Link to="/" class="active">Home</Link></li>
                    <li><Link to="/blogs" >Blogs</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact" >Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
    
}

export default Header