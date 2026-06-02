import logo from "../assets/logo.png";

import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import axios from "axios";

import "./../styles/Login.css";

import background from "../assets/background.jpg";

function Login({ darkMode }) {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [showErrorPopup, setShowErrorPopup] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION
    if (
      !formData.email.trim() ||
      !formData.password.trim()
    ) {

      setErrorMessage(
        "Please enter both your email and password before continuing."
      );

      setShowErrorPopup(true);

      return;
    }

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      navigate("/home");

    } catch (error) {

      console.log(error);

      setErrorMessage(
        error.response?.data?.message ||
        "Invalid email or password. Please try again."
      );

      setShowErrorPopup(true);
    }
  };

  return (

    <div
      className="login-page"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >

      <div className="overlay">

        <div className="login-box">

          <div className="logo-area">

            <div className="logo-circle">

              <img
                src={logo}
                alt="School Logo"
                className="school-logo"
              />

            </div>

            <h2>
              Campus Lost & Found
            </h2>

            <p>
              Sign in to continue
            </p>

          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
            />

            <button type="submit">
              Login
            </button>

          </form>

          <p className="switch-auth">

            Don't have an account?

            <Link to="/register">
              Register
            </Link>

          </p>

        </div>

      </div>

      {/* ERROR POPUP */}

      {showErrorPopup && (

        <div className="preview-modal">

          <div
            className={`preview-box ${
              darkMode
                ? "dark-preview"
                : ""
            }`}
          >

            <h3>
              Login Error
            </h3>

            <p>
              {errorMessage}
            </p>

            <button
              className="no-btn"
              onClick={() =>
                setShowErrorPopup(false)
              }
            >
              Okay
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Login;