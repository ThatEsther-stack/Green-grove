import React from 'react'
import './Achievements.css'

const Achievements = () => {
  return (
    <section className="achievements">
      <div className="achievements-container">
        <div className="achievements-left">
          <h3>Some Numbers</h3>
          <h2>What we did so far</h2>
        </div>
        <div className="achievements-right">
          <div className="achievement-item">
            <h1>350+</h1>
            <p>Completed Projects</p>
          </div>
          <div className="achievement-item">
            <h1>12+</h1>
            <p>Years Experience</p>
          </div>
          <div className="achievement-item">
            <h1>5+</h1>
            <p>Team Members</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
