import React from 'react'
import './Hero.css'
import heroImg from '../../assets/Hero.png'
import dark_arrow from '../../assets/dark_arrow.png'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>Let’s Grow Something Beautiful Together</h1>
            <p>We believe that nature and design work hand in hand to create spaces that inspire peace and connection. From vibrant blooms to lush landscapes, we’re here to turn your gardening dreams into living beauty.</p>
       <Link to="/articles" className="btn">
          Articles <img src={dark_arrow} alt="" />
        </Link>
        </div>
      
    </div>
  )
}

export default Hero
