import {
  useEffect,
  useState
} from "react";

import axios from "axios";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import "./../styles/ViewClaims.css";

function ViewClaims({
  darkMode,
  setDarkMode
}) {

  const { id } = useParams();

  const [claims, setClaims] =
    useState([]);

  const [item, setItem] =
    useState(null);

  const [selectedImage,
    setSelectedImage] =
    useState(null);

  const fetchClaims =
    async () => {

      try {

        const claimsResponse =
          await axios.get(
            `http://localhost:5000/api/claims/${id}`
          );

        setClaims(
          claimsResponse.data
        );

        const itemsResponse =
          await axios.get(
            "http://localhost:5000/api/items"
          );

        const currentItem =
          itemsResponse.data.find(
            (item) =>
              item.id === Number(id)
          );

        setItem(currentItem);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchClaims();

  }, []);

  return (

    <div>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div
        className={`claims-container ${
          darkMode
            ? "dark-page"
            : ""
        }`}
      >

        <h2>

          {item?.category ===
          "lost"
            ? "Finder Responses"
            : "People Claiming This Item"}

        </h2>

        <div className="claims-grid">

          {claims.length === 0 ? (

          <div className="no-responses">

  <p>
    No finder responses yet.
    Please be patient.
  </p>

  <button
    className="back-home-btn"
    onClick={() =>
      window.location.href = "/home"
    }
  >
    Click Here To Go Back Home
  </button>

</div>

          ) : (

            claims.map((claim) => (

              <div
                className="claim-card"
                key={claim.id}
              >

                <h3>
                  {claim.full_name}
                </h3>

                <p>
                  {claim.claimer_description}
                </p>

                {claim.proof_image && (

                  <img
                    src={`http://localhost:5000/uploads/${claim.proof_image}`}
                    alt="Proof"
                    className="claim-image"
                    onClick={() =>
                      setSelectedImage(
                        `http://localhost:5000/uploads/${claim.proof_image}`
                      )
                    }
                  />

                )}

                <div className="claim-info">

                  <p>

                    <strong>Email:</strong>

                    {" "}

                    {claim.email || "N/A"}

                  </p>

                  <p>

                    <strong>Phone:</strong>

                    {" "}

                    {claim.phone}

                  </p>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

      {selectedImage && (

        <div
          className="image-modal"
          onClick={() =>
            setSelectedImage(null)
          }
        >

          <span className="close-modal">
            ×
          </span>

          <img
            src={selectedImage}
            alt="Preview"
            className="modal-image"
          />

        </div>

      )}

    </div>
  );
}

export default ViewClaims;