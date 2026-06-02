
// MYPOSTS.JSX

import {
  useEffect,
  useState
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import "./../styles/Home.css";

function MyPosts({
  darkMode,
  setDarkMode,
}) {

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedItemId, setSelectedItemId] =
    useState(null);

  const [items, setItems] =
    useState([]);

  const [selectedImage,
    setSelectedImage] =
    useState(null);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {

    fetchMyPosts();

  }, []);

  const fetchMyPosts =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5000/api/items"
          );

        const myPosts =
          response.data.filter(
            (item) =>
              item.user_id ===
              user.id
          );

        setItems(myPosts);

      } catch (error) {

        console.log(error);
      }
    };

  const handleDelete =
    async (id) => {

      try {

        await axios.delete(
          `http://localhost:5000/api/items/${id}`
        );

        fetchMyPosts();

      } catch (error) {

        console.log(error);
      }
    };

  return (

    <div>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="home-container">

        <h2>
          My Posts
        </h2>

        <div className="items-grid">

          {items.length === 0 ? (

            <div className="no-posts">

              <h3>
                You do not have any posts yet.
              </h3>

              <p>
                Create a lost or found post to get started.
              </p>

              <Link to="/create">

                <button className="create-first-post-btn">
                  + Create Post
                </button>

              </Link>

            </div>

          ) : (

            items.map((item) => (

              <div
                className="item-card"
                key={item.id}
              >

                {item.image_url && (

                  <img
                    src={`http://localhost:5000/uploads/${item.image_url}`}
                    alt={item.title}
                    className="item-image"
                    onClick={() =>
                      setSelectedImage(
                        `http://localhost:5000/uploads/${item.image_url}`
                      )
                    }
                  />

                )}

                <div className="item-content">

                  <p className="poster-name">

                    Posted by:
                    {" "}

                    <strong>
                      You
                    </strong>

                  </p>

                  <div className="post-header">

                    <h3>
                      {item.title}
                    </h3>

                    <div className="post-notifications">

                      {item.claim_count >
                        0 && (

                        <span className="claim-badge">

                          🔔 {item.claim_count}

                        </span>

                      )}

                    </div>

                  </div>

                  <p>
                    {item.description}
                  </p>

                  <span
                    className={
                      item.category ===
                      "lost"
                        ? "lost-label"
                        : "found-label"
                    }
                  >

                    {item.category.toUpperCase()}

                  </span>

                  <small>
                    {item.location}
                  </small>

                  <div className="card-buttons">

                    {/* LOST POSTS */}

                    {item.category ===
                      "lost" && (

                      <>

                        <Link
                          to={`/view-claims/${item.id}`}
                        >

                          <button
                            className="claim-btn"
                            title="View finder responses"
                          >

                            Finder Responses

                          </button>

                        </Link>

                        <button
                          className="claimed-btn"
                          title="Mark item as recovered"
                          onClick={() => {

                            setSelectedItemId(item.id);

                            setShowDeleteModal(true);

                          }}
                        >

                          Item Found

                        </button>

                      </>

                    )}

                    {/* FOUND POSTS */}

                    {item.category ===
                      "found" && (

                      <>

                        <Link
                          to={`/view-claims/${item.id}`}
                        >

                          <button
                            className="claim-btn"
                            title="View ownership claims"
                          >

                            View Claims

                          </button>

                        </Link>

                        <button
                          className="claimed-btn"
                          onClick={() => {

                            setSelectedItemId(item.id);

                            setShowDeleteModal(true);

                          }}
                        >

                          Item Claimed

                        </button>

                      </>

                    )}

                  </div>

                  <p className="post-date">

                    {new Date(
                      item.created_at
                    ).toLocaleDateString(
                      "en-GB",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}

                  </p>

                </div>

              </div>

            ))

          )}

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

      {showDeleteModal && (

        <div className="delete-modal">

          <div
            className={`delete-box ${
              darkMode
                ? "dark-delete"
                : ""
            }`}
          >

            <h2>
              Confirm Action
            </h2>

            <p>

              Are you sure this item has been
              claimed?

            </p>

            <div className="delete-buttons">

              <button
                className="yes-delete"
                onClick={() => {

                  handleDelete(
                    selectedItemId
                  );

                  setShowDeleteModal(false);

                }}
              >
                Yes
              </button>

              <button
                className="no-delete"
                onClick={() =>
                  setShowDeleteModal(false)
                }
              >
                No
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default MyPosts;

