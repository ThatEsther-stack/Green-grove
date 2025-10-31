import React from 'react'
import './Footer.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-col">
          <h2 className="footer-logo">Green Grove</h2>
          <p>
            Transforming outdoor spaces into lush, thriving gardens. 
            Your peace, our passion.
          </p>
          <div className="footer-socials">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaPinterest />
            <FaYoutube />
          </div>
        </div>
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
           <Link to="/"><li>Home</li></Link>
           <Link to="/about"><li>About Us</li></Link> 
         <Link to="/articles"><li>Articles</li></Link>
            <Link to="/gardeningEssentials"><li>Gardening Essentials</li></Link>
          <Link to="/contact"> <li>Contact Us</li></Link> 
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <p>+1 (123) 456-789</p>
          <p>info@greengrove.com</p>
          <p>4517 Washington Ave<br/> Manchester, Kentucky 39495</p>
        </div>

        <div className="footer-col">
          <h3>Get the latest info</h3>
          <div className="newsletter">
            <input type="email" placeholder="Email address" />
            <button>→</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Green Grove. All Rights Reserved.</p>
        <div className="footer-links">
          <span>User Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
