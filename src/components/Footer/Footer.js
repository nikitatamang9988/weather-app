import React from "react";
import "./Footer.css";
import Nikki from "../assets/nikki.jpg";
import Mail from "../assets/mail.jpg";
import Link from "../assets/linkedin.png";
import Git from "../assets/github.jpg";

export default function Footer() {
  const handleEmailClick = () => {
    console.log("checking 123");
    if (typeof window === "undefined") return;
    const email = "nikitatamang9988@gmail.com";
    const subject = encodeURIComponent("Hello Nikita");
    const body = encodeURIComponent("Dear Nikita,\n\n");

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`
    );
  };

  return (
    <div className="container">
      <div className="left-container">
        <img src={Nikki} alt="profile" />
      </div>

      <div className="right-card">
        {/* Email */}
        <div className="box1" onClick={handleEmailClick} role="button">
          <div className="image">
            <img src={Mail} alt="pic" />
          </div>
          <div className="right-container1">
            <p>nikitatamang9988@gmail.com</p>
          </div>
        </div>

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
