import React from 'react'
import logo from '../assets/Logo.png'
import big from '../assets/Container (5).png'

const Header = () => {
  return (
    <div>
        <h3 className='h3'>Free Courses 🌟 Sale Ends Soon, Get It Now</h3>
        <div className='groups'>
            <div className='group'>
                <img src={logo} alt="" />
                <h3 className='five'>Home</h3>
                <h3 className='five'>Courses</h3>
                <h3 className='five'>About Us</h3>
                <h3 className='five'>Pricing</h3>
                <h3 className='five'>Contact</h3>
            </div>
            <div className='buttons'>
                <button className='btn'>Sign Up</button>
                <button className='but'>Login</button>
            </div>
            
        </div>
        <div className='two'>
            <div><h1 className='h1'>UI/UX Design Course</h1></div>
            <div><p className='p'>Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive 
                <br />options to cater to your needs: Free and Pro. We believe in providing flexible and 
                <br />affordable pricing options for our services. Whether you're an individual looking to 
                <br />enhance your skills or a business seeking professional development solutions, we have a plan that 
                <br />suits you. Explore our pricing options below and choose the one that best fits your requirements.</p></div>
            </div>
            <hr />
            <img src={big} alt="" className='big'/>
    </div>
  )
}

export default Header