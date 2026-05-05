import React from 'react'
import './Footer.css'
import { assets } from '../../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
       <div className="footer-content">
        <div className="footer-content-left">
            <img className="LOGOimg"src={assets.logo} alt=""/>
            <p>Hostel life doesn’t have to be expensive. Discover thrifted items your seniors no longer need — affordable, trusted, and just a tap away. Buy smarter, live better.</p>
            <div className='footer-social-icons'>
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>Get in Touch</h2>
            <ul>
                <li>+121213654789</li>
                <li>tasks@nextmate.com</li>
            </ul>
        </div>

       </div>
       <hr />
       <p className="footer-copyright"> Copyright 2024 @ NextMate.com -All Right Reserved.</p>
    </div>
  )
}

export default Footer
