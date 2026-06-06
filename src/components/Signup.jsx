import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupData } from "../Data/SignupData";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupHandler = (event) => {
    event.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((user) => user.email === email);

  if (userExists) {
    alert("User already exists");
    return;
  }

  users.push({
    username,
    email,
    password,
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful");
  navigate("/login");
  };

  return (
    <div className="signup-page-wrapper">
      <div className="signup-card">
        <h1>Sign Up</h1>
        <form onSubmit={signupHandler}>
          <div className="signup-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="signup-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="signup-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />
          </div>

          <button className="signup-button" type="submit">
            Create account
          </button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
