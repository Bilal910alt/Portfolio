import React from 'react'
import TelegramIcon from "../assets/image/telegram.svg";
import FacebookmIcon from "../assets/image/facebook.svg";
import InstagramIcon from "../assets/image/instagram.svg";
import PhoneIcon from "../assets/image/phone.svg";
import WhatsappIcon from "../assets/image/whatsapp.svg";
import YouTubeIcon from "../assets/image/youtube.svg";
export const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer_bbox">
            <div className="footer_box1">
              <h1 className="footer_title1">How u can contact with me</h1>
              <div className="footer_ct">
                <li><a href="https://t.me/bilolweb" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={TelegramIcon} alt="Telegram" />
                </a></li>
                <li><a href="tel:+998877879010" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={PhoneIcon} alt="Phone" />
                </a></li>

                <li><a href="#!" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={WhatsappIcon} alt="WhatSapp" />
                </a></li>

                <li><a href="#!" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={InstagramIcon} alt="Instagram" />
                </a></li>
              </div>
              <h1 className="footer_title1">Soon:</h1>
              <div className="footer_ct">
                <li><a href="#!" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={FacebookmIcon} alt="Facebook" />
                </a></li>
                <li><a href="#!" target="_blank" rel="noreferrer">
                  <img className='footer_img' src={YouTubeIcon} alt="YouTube" />
                </a></li>
              </div>
            </div>
            <div className="footer_box2">
              <h1 className="footer_title2">Every journey starts with a</h1>
              <h1 className="footer_title2">fist step - here`s mine.</h1>
              <a href="/CV_Bilol_clean.pdf" target="_blank" className="footer_cvbtn">
                View CV
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
