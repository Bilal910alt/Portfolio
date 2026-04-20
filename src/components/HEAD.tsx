import React from 'react'
import AboutIcon from "../assets/image/about.png";
import RoboIcon from "../assets/image/robo.png";
import NasaIcon from "../assets/image/nasa.png";
import GoogleIcon from "../assets/image/google.png";
import MicrasoftIcon from "../assets/image/mic.png";
import ProWebtIcon from "../assets/image/pro.png";

const Header = () => {
  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    element?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <header className='header'>
        <div className="container">
          <div className="header_box">
            <p className="header_text">Hi, my name`s</p>
            <h2 className="header_title">Bilol</h2>
            <p className="header_text2">Frontend-developer.</p>
            <p className="header_text3">I create modern and fast web applications.</p>

            <div className="header_btns">

              <button
                className="header_btn"
                onClick={() => scrollToSection("about")}
              >
                <span>About me</span>
              </button>

              <button
                className="header_btn"
                onClick={() => scrollToSection("work")}
              >
                <span>Work Expirince</span>
              </button>

              <button
                className="header_btn"
                onClick={() => scrollToSection("education")}
              >
                <span>Educations</span>
              </button>

            </div>
          </div>
        </div>
      </header>

      <div className="about" id="about">
        <div className="container">
          <div className="about_box">
            <h2 className="title">About Me</h2>
            <div className="about_box2">
              <p className="about_text">
                I’m Bilol, a frontend developer focused on building modern, fast, and visually engaging web applications.
                I enjoy creating clean UI, smooth animations, and user-friendly experiences using React and modern web technologies.
                I’m constantly improving my skills and exploring new ways to make web interfaces more interactive
              </p>
              <img src={AboutIcon} alt="" className="about_img" />
            </div>
          </div>
        </div>
      </div>

      <div className="work" id="work">
        <div className="container">

          <div className="work_box">
            <h2 className="title">Work Expirince</h2>

            <div className="work_cards">
              <img src={RoboIcon} alt="" className="work_img" />
              <div className="work_box2">
                <h1 className="work_title2">🚀 Roboschool</h1>
                <p className="work_text">
                  Worked on educational and practical projects in programming and robotics.
                  Learned the basics of software development, algorithm logic, and building simple applications.
                  Participated in team tasks and improved problem-solving and technical skills.
                </p>
              </div>
            </div>

            <div className="work_cards">
              <img src={NasaIcon} alt="" className="work_img" />
              <div className="work_box2">
                <h1 className="work_title2">🛰️ NASA (educational / project experience)</h1>
                <p className="work_text">
                  Studied space-related technologies, data analysis, and engineering concepts
                  through academic projects. Worked on simulations and research-based assignments.
                </p>
              </div>
            </div>

            <div className="work_cards">
              <img src={GoogleIcon} alt="" className="work_img" />
              <div className="work_box2">
                <h1 className="work_title2">🌐 Google (technologies experience)</h1>
                <p className="work_text">
                  Worked with Google services and tools in educational and personal projects.
                  Improved skills in working with digital ecosystems and web resources.
                </p>
              </div>
            </div>

            <div className="work_cards">
              <img src={MicrasoftIcon} alt="" className="work_img" />
              <div className="work_box2">
                <h1 className="work_title2">💻 Micrasoft (development experience)</h1>
                <p className="work_text">
                  Used Windows for development, set up environments, worked with coding tools,
                  tested projects, and improved technical workflow skills.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="education" id="education">
        <div className="container">

          <div className="education_box">
            <h2 className="title">Education</h2>

            <div className="education_cards">
              <img src={RoboIcon} alt="" className="education_img" />
              <div className="education_box2">
                <h1 className="education_title2">🤖 Roboschool</h1>
                <p className="education_text">
                  Studied fundamentals of programming, robotics, and computational thinking.
                  Worked on hands-on projects and learned logic, sensors, and automation.
                </p>
              </div>
            </div>

            <div className="education_cards">
              <img src={ProWebtIcon} alt="" className="education_img" />
              <div className="education_box2">
                <h1 className="education_title2">🏫 ProWeb</h1>
                <p className="education_text">
                  Learned HTML, CSS, JavaScript, React, responsive design, and real-world projects.
                  Worked with Git and improved frontend development skills.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Header