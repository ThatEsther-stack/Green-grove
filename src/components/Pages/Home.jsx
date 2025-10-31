import React from 'react'

import Hero from './Hero'
import Programs from './programs'
import About from './About'
import Title from '../Title/Title'
import Reviews from '../Reviews/Reviews'
import Achievements from '../Achievements/Achievements'

const Home = () => {
  return (
    <div className=",container">
      <Hero />
      <Title subTitle="Our PROGRAM" title="What We Offer" />
      <Programs />
      <About />
      <Title subTitle="Bloom Report" title="Tracing Nature’s Story" />
      <Reviews />
      <Achievements/>
    </div>
  )
}

export default Home
