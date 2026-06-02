import { useState } from "react";
import axios from "axios";

import {
  useNavigate,
  useParams,
  useLocation
} from "react-router-dom";

import Navbar from "../components/Navbar";

import "./../styles/ClaimItem.css";

function ClaimItem({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const { id } = useParams();

  const location = useLocation();

  const [showSuccess, setShowSuccess] =
    useState(false);

  const [showPreview, setShowPreview] =
    useState(false);

  const [showErrorPopup, setShowErrorPopup] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [proofImage, setProofImage] =
    useState(null);

  const [formData, setFormData] =
    useState({
      full_name: "",
      email: "",
      phone: "",
      claimer_description: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {

    setProofImage(
      e.target.files[0]
    );
  };

  const handleSubmit = async () => {

    try {

      const data = new FormData();

      data.append("item_id", id);

      data.append(
        "full_name",
        formData.full_name
      );

      data.append(
        "claimer_description",
        formData.claimer_description
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "phone",
        formData.phone
      );

      if (proofImage) {

        data.append(
          "proof_image",
          proofImage
        );
      }

      await axios.post(
        "http://localhost:5000/api/claims",
        data,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setShowPreview(false);

      setShowSuccess(true);

    } catch (error) {

      console.log(error);

      setErrorMessage(
        "Failed to send information. Please try again."
      );

      setShowErrorPopup(true);
    }
  };

  const handleContinue = () => {

    // VALIDATION
    if (
      !formData.full_name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.claimer_description.trim()
    ) {

      setErrorMessage(
        "Please enter all required information before continuing."
      );

      setShowErrorPopup(true);

      return;
    }

    // PHONE VALIDATION
    if (
      formData.phone.length !== 10
    ) {

      setErrorMessage(
        "Phone number must contain 10 digits."
      );

      setShowErrorPopup(true);

      return;
    }

    setShowPreview(true);
  };

  return (

    <div>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="claim-container">

        <div className="claim-box">

          <h2>

            {location.state?.category === "found"
              ? "Contact Finder"
              : "Contact Item Owner"}

          </h2>

          <form
            className="claim-form"
            onSubmit={(e) =>
              e.preventDefault()
            }
          >

            <input
              type="text"
              name="full_name"
              placeholder="Your Name"
              value={formData.full_name}
              onChange={handleChange}
              required
            />

            <textarea
              name="claimer_description"
              placeholder="Describe the item clearly"
              value={
                formData.claimer_description
              }
              onChange={handleChange}
              required
            ></textarea>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              maxLength="10"
              pattern="[0-9]{10}"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={handleContinue}
            >
              Continue
            </button>

          </form>

        </div>

      </div>

      {/* PREVIEW POPUP */}

      {showPreview && (

        <div className="preview-modal">

          <div
            className={`preview-box ${
              darkMode
                ? "dark-preview"
                : ""
            }`}
          >

            <h3>
              Confirm Your Details
            </h3>

            <p>
              <strong>Name:</strong>{" "}
              {formData.full_name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {formData.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {formData.phone}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {formData.claimer_description}
            </p>

         {proofImage && (

  <div className="preview-image-container">

    <img
      src={URL.createObjectURL(proofImage)}
      alt="Proof Preview"
      className="preview-image"
    />

  </div>

)}

            <div className="preview-buttons">

              <button
                className="yes-btn"
                onClick={handleSubmit}
              >
                Send
              </button>

              <button
                className="no-btn"
                onClick={() =>
                  setShowPreview(false)
                }
              >
                X
              </button>

            </div>

          </div>

        </div>

      )}

      {/* SUCCESS POPUP */}

      {showSuccess && (

        <div className="success-modal">

          <div
            className={`success-box ${
              darkMode
                ? "dark-success"
                : ""
            }`}
          >

            <h2>
              Information Sent Successfully ✨
            </h2>

            <p>

              Your information has been
              delivered successfully.

              <br /><br />

              Keep your phone nearby —
              the owner may contact you
              very soon.

            </p>

            <button
              onClick={() =>
                navigate("/home")
              }
            >
              Go Back Home
            </button>

          </div>

        </div>

      )}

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
              Incomplete Information
            </h3>

            <p>
              {errorMessage}
            </p>

            <div className="preview-buttons">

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

        </div>

      )}

    </div>
  );
}

export default ClaimItem;