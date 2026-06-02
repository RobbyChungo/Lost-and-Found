import { useState } from "react";

import axios from "axios";

import {
  Link,
  useNavigate
} from "react-router-dom";

import logo from "../assets/logo.png";

import "./../styles/Login.css";

function Register({ darkMode }) {

  const navigate = useNavigate();

const [showErrorPopup, setShowErrorPopup] =
  useState(false);

const [errorMessage, setErrorMessage] =
  useState("");


  const [showPreview, setShowPreview] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );


      navigate("/");

    } catch (error) {

      console.log(error);

    
setErrorMessage(
  "Some information entered already exists or is invalid. Please review your details and try again."
);

setShowErrorPopup(true);


    }
  };

  return (

   <div
  className={`login-page ${
    darkMode ? "dark-login" : ""
  }`}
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

            <h2>Create Account</h2>

          </div>

          <form
            className="login-form"
            onSubmit={(e) =>
              e.preventDefault()
            }
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPreview(true)
              }
            >
              Create Account
            </button>

          </form>

          <p className="switch-auth">

            Already have an account?

            <Link to="/">
              Login
            </Link>

          </p>

        </div>

      </div>
{showPreview && (

  <div className="preview-modal">

    <div
   className={`preview-box ${
  darkMode ? "dark-preview" : ""
}`}
    >

      <h3>
        Confirm Your Details
      </h3>

      <p>
        Please confirm that your
        credentials are correct.
      </p>

      <div className="preview-details">

        <p>
          <strong>Name:</strong>
          {" "}
          {formData.name}
        </p>

        <p>
          <strong>Email:</strong>
          {" "}
          {formData.email}
        </p>

        <p>
          <strong>Password:</strong>
          {" "}
          {formData.password}
        </p>

      </div>

      <div className="preview-buttons">

        <button
          className="yes-btn"
          onClick={handleSubmit}
        >
          Confirm
        </button>

        <button
          className="no-btn"
          onClick={() =>
            setShowPreview(false)
          }
        >
          Cancel
        </button>

      </div>

    </div>

  </div>

)}

{showErrorPopup && (

  <div className="preview-modal">

    <div
      className={`preview-box ${
        darkMode ? "dark-preview" : ""
      }`}
    >

      <h3>
        Registration Failed
      </h3>

      <p>
        {errorMessage}
      </p>

      <div className="preview-buttons">

        <button
          className="yes-btn"
          onClick={() =>
            setShowErrorPopup(false)
          }
        >
          Okay
        </button>

      </div>

    </div>

  </div>

)}


    </div>
  );
}

export default Register;