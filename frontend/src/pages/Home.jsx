
// 

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import Navbar from "../components/Navbar";

import "./../styles/Home.css";

function Home({ darkMode, setDarkMode }) {

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedItemId, setSelectedItemId] =
    useState(null);

  const navigate = useNavigate();

  const [items, setItems] =
    useState([]);

  const [myClaimsCount, setMyClaimsCount] =
    useState(0);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [selectedImage, setSelectedImage] =
    useState(null);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchItems = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/items"
      );

      setItems(response.data);

      const myPosts =
        response.data.filter(
          (item) =>
            item.user_id === user?.id
        );

      const totalClaims =
        myPosts.reduce(
          (total, item) =>
            total +
            Number(
              item.claim_count || 0
            ),
          0
        );

      setMyClaimsCount(totalClaims);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredItems =
    items.filter((item) => {

      const matchesSearch =

        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        item.description
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =

        filter === "all" ||

        item.category === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  const handleDelete =
    async (id) => {

      try {

        await axios.delete(
          `http://localhost:5000/api/items/${id}`
        );

        fetchItems();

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

        <div className="top-section">

          <input
            type="text"
            placeholder="Search items..."
            className="search-bar"
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <div className="filter-buttons">

            <button
              onClick={() =>
                setFilter("all")
              }
            >
              All
            </button>

            <button
              onClick={() =>
                setFilter("lost")
              }
            >
              Lost
            </button>

            <button
              onClick={() =>
                setFilter("found")
              }
            >
              Found
            </button>

            <Link to="/my-posts">

              <button className="create-btn">

                My Posts

                {myClaimsCount > 0 && (

                  <span className="nav-bell">

                    🔔 {myClaimsCount}

                  </span>

                )}

              </button>

            </Link>

          </div>

          <Link to="/create">

            <button className="create-btn">

              + Create Post

            </button>

          </Link>

        </div>

        <div className="items-grid">

          {filteredItems.map((item) => (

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

                    {user?.id === item.user_id
                      ? "You"
                      : item.user_name}

                  </strong>

                </p>

                <h3>{item.title}</h3>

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

                <div className="card-buttons">

                  {/* VIEWERS */}

                  {user?.id !==
                    item.user_id && (

                    <button
                      className="claim-btn"
                      title={
                        item.category ===
                        "lost"
                          ? "Click here to contact owner"
                          : "Click here to contact finder"
                      }
                      onClick={() =>

                        navigate(
                          `/claim/${item.id}`,
                          {
                            state: {
                              category:
                                item.category,
                            },
                          }
                        )

                      }
                    >

                      {item.category ===
                      "lost"
                        ? "I Found Your Item"
                        : "Claim Item"}

                    </button>

                  )}

                  {/* OWNER OF LOST ITEM */}

                  {user?.id ===
                    item.user_id &&

                    item.category ===
                      "lost" && (

                    <>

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

                    </>

                  )}

                  {/* OWNER OF FOUND ITEM */}

                  {user?.id ===
                    item.user_id &&

                    item.category ===
                      "found" && (

                    <>

                      <button
                        className="claimed-btn"
                        title="Mark item as claimed"
                        onClick={() => {

                          setSelectedItemId(item.id);

                          setShowDeleteModal(true);

                        }}
                      >

                        Item Claimed

                      </button>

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

                    </>

                  )}

                </div>

              </div>

            </div>

          ))}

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

export default Home;
