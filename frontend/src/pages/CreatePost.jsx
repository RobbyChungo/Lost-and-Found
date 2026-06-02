import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import "./../styles/CreatePost.css";

function CreatePost({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
  });

  const [image, setImage] = useState(null);

  const [loading, setLoading] =
    useState(false);

  const [showSuccess, setShowSuccess] =
    useState(false);

  // HANDLE TEXT INPUTS
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE IMAGE
  const handleImageChange = (e) => {

    if (e.target.files.length > 0) {

      setImage(e.target.files[0]);
    }
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const token =
        localStorage.getItem("token");

      const data = new FormData();

      data.append(
        "title",
        formData.title
      );

      data.append(
        "description",
        formData.description
      );

      data.append(
        "category",
        formData.category
      );

      data.append(
        "location",
        formData.location
      );

      // APPEND IMAGE ONLY IF IT EXISTS
      if (image) {

        data.append("image", image);
      }

      console.log("SUBMIT CLICKED");

      for (
        let pair of data.entries()
      ) {

        console.log(
          pair[0],
          pair[1]
        );
      }

      const response =
        await axios.post(
          "http://localhost:5000/api/items",
          data,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      console.log(response.data);

      setShowSuccess(true);

      // CLEAR FORM
      setFormData({
        title: "",
        description: "",
        category: "",
        location: "",
      });

      setImage(null);

    } catch (error) {

      console.log(
        "CREATE POST ERROR:",
        error
      );

      if (error.response) {

        console.log(
          error.response.data
        );
      }

      alert("Failed to create post");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="create-container">

        <div className="create-box">

          <h2>
            Create Lost/Found Post
          </h2>

          <form
            className="create-form"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >

            <input
              type="text"
              name="title"
              placeholder="Item Title"
              value={formData.title}
              required
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              required
              onChange={handleChange}
            ></textarea>

            <select
              name="category"
              value={formData.category}
              required
              onChange={handleChange}
            >

              <option value="">
                Select Category
              </option>

              <option value="lost">
                Lost
              </option>

              <option value="found">
                Found
              </option>

            </select>

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              required
              onChange={handleChange}
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <button
              type="submit"
              disabled={loading}
            >

              {loading
                ? "Posting..."
                : "Create Post"}

            </button>

          </form>

        </div>

      </div>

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
              Post Created Successfully 🎉
            </h2>

            <p>
              Your post has been
              published successfully.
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

    </div>
  );
}

export default CreatePost;