import React from 'react'
import './About.css'
import aboutImg from '../../assets/about-image.png'
import playIcon from '../../assets/play-icon.png'


const About = () => { 
  return (
    <div className='about'>
        <div className="about-left">
            <img src={aboutImg}alt="" className='about-img'/>
         <img src={playIcon} alt="" className='play-icon'/>
        </div>
        <div className="about-right">
            <h3>The Green Story</h3>
            <h2>Where growth meets creativity</h2>
            <p>Every great garden begins with a seed a small spark of curiosity that grows into something extraordinary. At Green Grove, that seed was our love for nature and the simple joy of watching life bloom from the earth.</p>
            <p>Over time, that passion turned into a purpose to inspire others to slow down, reconnect with nature, and find beauty in every leaf, petal, and patch of soil. We believe that growth is more than what happens in the garden; it’s a reflection of who we are becoming.</p>
            <p>Today, we share that journey with you through guides, inspiration, and ideas that nurture both your plants and your peace of mind. Because when we grow together, the world becomes a little greener, one garden at a time.</p>
        </div>
                
    </div>
  )
}

export default About
