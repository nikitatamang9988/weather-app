import React from "react";
import "./Footer.css";
import Nikki from "../assets/nikki.jpg";
import Mail from "../assets/mail.jpg";
import Link from "../assets/linkedin.png";
import Git from "../assets/github.jpg";

export default function Footer() {
  return (
    <div className="container">
      <div className="left-container">
        <img src={Nikki} alt="profile" />
      </div>

      <div className="right-card">
        {/* Email */}
        <a
          href="mailto:nikitatamang9988@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          // className="box1"
        >
          <div className="box1">
            <div className="image">
              <img src={Mail} alt="pic" />
            </div>
            <div className="right-container1">
              <p>nikitatamang9988@gmail.com</p>
            </div>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/nikita-tamang-343859397/"
          target="_blank"
          rel="noopener noreferrer"
          // className="box2"
        >
          <div className="box2">
            <div className="image">
              <img src={Link} alt="pic" />
            </div>
            <div className="right-container2">
              <p>https://www.linkedin.com/in/nikita-tamang-343859397/</p>
            </div>
          </div>
        </a>

        <a
          href="https://github.com/nikitatamang9988"
          target="_blank"
          rel="noopener noreferrer"
          // className="box3"
        >
          <div className="box3">
            <div className="image">
              <img src={Git} alt="pic" />
            </div>
            <div className="right-container3">
              <p>https://github.com/nikitatamang9988</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
