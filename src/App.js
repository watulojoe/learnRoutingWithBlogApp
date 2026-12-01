import { useState } from "react"
import { useEffect } from "react"

import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import BlogList from './components/BlogList';
import Home from './components/Home';
import { Route, Routes } from 'react-router-dom';
import BlogDetail from "./components/BlogDetail";

function App() {

  const [blogs, setBlogs] = useState([])
  const [blog, setBlog] = useState({})

  useEffect(
        function(){
            async function getBlogs() {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts")
                const data = await res.json()
                setBlogs(data)
            }
            getBlogs()

        }, []
  )

  function getBlog(blog) {
    console.log(blog.id)
    setBlog(blog)
    console.log(blog)
  }

  function deleteBlog(id) {
    console.log("delete", id)
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
      }).then(response => response.json()).then(json => setBlog({}))  
  }


  return (
    <>
      <Header/>
      <Footer/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/blogs' element={<BlogList deleteBlog={deleteBlog} getBlog={getBlog} blogs={blogs}/>}/>
        <Route path='/blogs/:id' element={<BlogDetail onDelete={deleteBlog} blog={blog} />}/>

      </Routes>

    </>
  );
}

export default App;
