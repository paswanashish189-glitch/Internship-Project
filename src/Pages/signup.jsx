
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import InputField from "../Component/inuputField";
import Button from "../Component/Button";
import Checkbox from "../Component/Checkbox";
import SignupValidate from "../Component/Signupvalidate";
import "../Theme/signup.css";

const Signup = () => {

  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();

    const error = SignupValidate(
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      agree
    );

    if (error) {
      alert(error);
      return;
    }

    localStorage.setItem("firstName", firstName);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Signup Successfully!");

    navigate("/signin");
  };

  return (
    <div className="Signup-page">

      <form onSubmit={handleSignup}>

        <h1 className="signup-hed">
          Create your account
        </h1>

        <p className="signup-para">
          Sign up to access the practice dashboard.
        </p>

        <div className="row">

          <InputField
            label="First Name"
            type="text"
            placeholder="Enter First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />

          <InputField
            label="Last Name"
            type="text"
            placeholder="Enter Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />

        </div>

        <div className="email-row">

          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

        </div>

        <div className="row2">

          <InputField
            label="Password"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <InputField
            label="Confirm Password"
            type="password"
            placeholder="Enter Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

        </div>

        <p className="password-info">
          Use at least 8 characters, with letter & number
        </p>

        <Checkbox
          text="I agree to the Terms"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />

        <Button type="submit">
          Create Account
        </Button>

        <p className="signin-text">
          Already have account?{" "}
          <Link to="/signin">Sign in</Link>
        </p>

      </form>

    </div>
  );
};

export default Signup;

