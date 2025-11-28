import React from 'react'
import '../Openpage.css'
import logo from '../assets/Logo.png'
import subtract from '../assets/Subtract.png'
import phone from '../assets/Vector (Stroke) (2).png'
import location from '../assets/Subtract (1).png'
import facebook from '../assets/Button.png'
import twitter from '../assets/Button (1).png'
import instagram from '../assets/Button (2).png'

const Footer = () => {
  return (
    <div className='theend'>
        <div className='foot'>
            <div>
              <div>
                <img src={logo} alt="Logo" />
                <div className='friend'>
                  <img src={subtract} alt="Subtract" /><p>hello@skillbridge.com</p>
                </div>
                <div className='telephone'>
                  <img src={phone} alt="Phone" /><p>+91 91813 23 2309</p>
                </div>
                <div className='location'>
                  <img src={location} alt="" /><p>Somewhere in the World</p>
                </div>
              </div>
            </div>
            <div>
              <h3>Home</h3>
              <p className='fp'>Benefits</p>
              <p className='fp'>Our Courses</p>
              <p className='fp'>Our testimonials</p>
              <p className='fp'>Our FAQ</p>
            </div>
            <div>
              <h3>About us</h3>
              <p className='fp'>Company</p>
              <p className='fp'>Achievements</p>
              <p className='fp'>Our goals</p>
            </div>
            <div>
              <h3>Social Profiles</h3>
              <div className='profile'>
                <img src={facebook} alt="" />
                <img src={twitter} alt="" />
                <img src={instagram} alt="" />
              </div>
            </div>
        </div>
    </div>
  )
}

export default Footer