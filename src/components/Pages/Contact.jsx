import React from 'react'
import './Contact.css'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

const Contact = () => {
  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you — let’s grow something beautiful together 🌿</p>
      </div>

      <div className="contact-container">
        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form>
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Enter subject" />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea placeholder="Type your message here..." rows="5"></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <div className="info-item">
            <FaEnvelope className="icon" />
            <p>greengrove06@gmail.com</p>
          </div>
          <div className="info-item">
            <FaPhone className="icon" />
            <p>+1 123-649-7501</p>
          </div>
          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <p>12 Hawthorn Terrace, Richmond, TW9 1AE, United Kingdom</p>
          </div>

          <div className="socials">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
