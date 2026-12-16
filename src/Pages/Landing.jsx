
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Theme/Landing.css";

const slides = [
  {
    title: "Complete Auth Flow",
    description:
      "Beautiful dark/light mode with smooth transitions, persistent across all pages and sessions.",
  },
  {
    title: "Secure Login",
    description:
      "Simple and secure authentication flow with clean validation and user-friendly forms.",
  },
  {
    title: "User Dashboard",
    description:
      "A responsive practice dashboard with profile, security and quick action features.",
  },
];

const Landing = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    setDarkTheme((prevTheme) => !prevTheme);
  };

  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prevSlide) => (prevSlide - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className={`home-page ${darkTheme ? "dark-theme" : ""}`}>
      <header className="home-header">
        <div className="logo">WebTech Practice</div>

        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>

          <button className="theme-btn" onClick={toggleTheme}>
            Theme
          </button>

          <Link to="/Signin" className="login-btn">
            Login
          </Link>

          <Link to="/Signup" className="signup-btn">
            Sign Up
          </Link>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-left">
          <h1>
            Launch your Web Tech
            <br />
            practice site in minutes
          </h1>

          <p>
            A clean, modern starter template with Login, Signup,
            Dashboard, Profile and Logout pages using only HTML/CSS/
            JS and browser localStorage. Perfect for learning and
            practicing web development fundamentals.
          </p>

          <div className="hero-buttons">
            <Link to="/Signup" className="hero-signup">
              Sign Up
            </Link>

            <Link to="/Signin" className="hero-login">
              I already have an account
            </Link>
          </div>
        </div>

        <div className="carousel">
          <div className="slide">
            <h3>{slides[currentSlide].title}</h3>
            <p>{slides[currentSlide].description}</p>
          </div>

          <button
            className="carousel-btn left"
            onClick={previousSlide}
          >
            ‹
          </button>

          <button
            className="carousel-btn right"
            onClick={nextSlide}
          >
            ›
          </button>

          <div className="dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={index === currentSlide ? "dot active" : "dot"}
                onClick={() => setCurrentSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About This Project</h2>

        <p className="about-description">
          This comprehensive template is designed for students and
          developers to practice modern web fundamentals—responsive
          layouts, accessible forms, client-side state management,
          and component architecture—without any frameworks or
          complex build processes.
        </p>

        <div className="about-list">
          <div>Single-file pages you can open directly in any modern browser</div>
          <div>Simple authentication flow with login and signup</div>
          <div>Browser localStorage based user information</div>
          <div>Responsive dashboard and reusable components</div>
          <div>Profile and account security pages</div>
          <div>Clean HTML, CSS and JavaScript structure</div>
        </div>
      </section>

      <section className="services-section" id="services">
        <h2>What's Included</h2>

        <div className="service-grid">
          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>

          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>

          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>

          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>

          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>

          <div className="service-card">
            <h4>Authentication Templates</h4>
            <p>
              Beautiful login and signup forms with real-time
              validation, error handling, and seamless localStorage
              integration.
            </p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>
          © 2025 WebTech Practice. Built for learning and growth.
        </p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>

          <button onClick={toggleTheme}>Theme</button>

          <Link to="/Signin">Login</Link>
          <Link to="/Signup">Sign Up</Link>
        </div>
      </footer>
    </div>
  );
};

export default Landing;