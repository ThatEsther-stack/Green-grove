import React, { useRef } from 'react'
import './Reviews.css'
import nextIcon from '../../assets/next-icon.png'
import backIcon from '../../assets/back-icon.png'
import user1 from '../../assets/user-1.png'
import user2 from '../../assets/user-2.png'
import user3 from '../../assets/user-3.png'
import user4 from '../../assets/user-4.png'

const Reviews = () => {
    
    const slider = useRef();
    let tx = 0;

    const slideForward = ()=>{
        if(tx > -50){
            tx -=25;
        }
        slider.current.style.transform =`translateX(${tx}%)`
    }
    const slideBackward = ()=>{
        if(tx < 0){
            tx +=25;
        }
        slider.current.style.transform =`translateX(${tx}%)`
    }
  return (
    <div className='Reviews'>
      <img src={nextIcon} alt="" className='next-btn' onClick={slideForward}/>
      <img src={backIcon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user1} alt="" />
                        <div>
                            <h3>Esther Williams </h3>
                            <span>Green grove</span>
                        </div>
                    </div>
                    <p>I used to struggle keeping my plants healthy, but the tips and guides on this site completely changed that. Now, my garden is thriving and I actually enjoy tending to it every morning!</p>
                </div>
            </li>

              <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user2} alt="" />
                        <div>
                            <h3>Penelope Nelson </h3>
                            <span>Green grove</span>
                        </div>
                    </div>
                    <p>The product suggestions here are spot on! I discovered the best tools for pruning and watering. My small backyard looks like a mini botanical garden now!</p>
                </div>
            </li>

              <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user3} alt="" />
                        <div>
                            <h3>  Bright Patrick </h3>
                            <span>Green grove</span>
                        </div>
                    </div>
                    <p>What I love most is how easy everything is to understand. From soil prep to plant care, the articles are clear and practical. It feels like I have a gardening coach by my side.</p>
                </div>
            </li>

              <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user4} alt="" />
                        <div>
                            <h3>Adams Micheal </h3>
                            <span>Green grove</span>
                        </div>
                    </div>
                    <p>It’s more than just a website it’s a space where you can learn, grow, and connect with other plant lovers. Green Grove helped me rediscover my love for nature.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Reviews
