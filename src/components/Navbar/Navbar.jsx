import React, { useEffect, useState } from 'react'
import "./Navbar.css"
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom';
const Navbar = () => {

const[sticky, setSticky] = useState(false);

useEffect(()=>{
  window.addEventListener('scroll', ()=>{
    window.scrollY > 50 ? setSticky(true) : setSticky(false)
  })
}, [])

  return (
    <nav className= {`container ${sticky? 'dark-nav' : ''}`}>
      <img src={logo} alt="" className='logo'/>
      <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/gardeningEssentials"><li>Gardening Essentials</li></Link>
       <Link to="/articles"><li>Articles</li></Link>
        <Link to="/about"><li>About Us</li></Link>
       <Link to="/contact"><li><button className='btn'>Contact Us</button></li> </Link>
      </ul>
    </nav>
  )
}

export default Navbar
