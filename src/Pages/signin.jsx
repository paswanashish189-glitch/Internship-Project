import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../Component/inuputField";
import Button from "../Component/Button";
import "../Theme/signin.css";

const Signin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignin = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    
    if (!savedEmail || !savedPassword) {
      alert("Please create an account first!");
      return;
    }

    if (email !== savedEmail) {
      alert("Invalid Email!");
      return;
    }

    if (password !== savedPassword) {
      alert("Invalid Password!");
      return;
    }

    localStorage.setItem(
      "loggedInFirstName",
      localStorage.getItem("firstName")
    );

    localStorage.setItem(
      "loggedInLastName",
      localStorage.getItem("lastName")
    );


    localStorage.setItem("loggedInEmail", savedEmail);

    console.log("Saved Email:", localStorage.getItem("email"));
    console.log("Saved Password:", localStorage.getItem("password"));
    alert("Login Successful!");
    navigate("/dashboard");
  };

  return (
    <div className="Signin-page">
      <form onSubmit={handleSignin}>
        <h1 className="signin-hed">Welcome Back</h1>

        <p className="signin-p">
          Sign in to continue to your dashboard
        </p>

        <div className="card">
          <InputField
            label="Email Address:"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <InputField
            label="Password:"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <p className="p2">
          Password must be at least 8 characters long.
        </p>

        <div className="check">
          <label>
            <input type="checkbox" />
            Remember me for 30 days
          </label>
          <span>Forgot password?</span>
        </div>

        <Button type="submit">Sign in</Button>

        <div className="check2">
          <label>New to WebTech Practice?</label>
          <Link to="/signup">Create an account</Link>
        </div>
      </form>
    </div>
  );
};

export default Signin;