import React,{ useState } from "react"
import './Hero.css'
import hero_image from'../Assets/hero_image.png' 

const Hero=()=>{
    return(<div className='hero'>
            <div className="hero-left">
                <h2>Season Specials</h2>
                <div>
                    <div className="hero-hand-icon">
                        <p>new</p>  
                        </div>
                         <p>collections</p>
                        <p>for beloved ones</p>
                       </div>
                       <div className="hero-latest-btn">
                        <div>Season Specials</div>
                        <i className="fa-solid fa-arrow-right"></i>

                       </div>
            </div>
            <div className="hero-right">
                <img src={hero_image} alt="" />
            </div>
    </div>)
}
export default Hero