import React from 'react'
import './programs.css'
import Program1 from '../../assets/program-1.png'
import Program2 from '../../assets/program-2.png'
import Program3 from '../../assets/program-3.png'
import Programicon1  from '../../assets/program-icon-1.png'
import Programicon2  from '../../assets/program-icon-2.png'
import Programicon3  from '../../assets/program-icon-3.png'

const Programs = () => {
  return (
    <div className='programs'>
      <div className="program">
        <img src={Program1} alt="" />
        <div className='captionTag'>
            <img src={Programicon2} alt="Gardening Tips" /> 
            <p>Gardening Techniques and Tips</p>
        </div>
      </div>
       <div className="program">
        <img src={Program2} alt="" />
          <div className='captionTag'>
            <img src={Programicon3} alt="Suggestion" />
            <p>Product Suggestion</p>
        </div>
      </div>
       <div className="program">
        <img src={Program3} alt="Tools" />
          <div className='captionTag'>
            <img src={Programicon1} alt="" />
            <p>Tools Suggestion</p>
        </div>
      </div>
    </div>
  )
}

export default Programs
