import ViewClaims from "./pages/ViewClaims";
import MyPosts from "./pages/MyPosts";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import ClaimItem from "./pages/ClaimItem";

import "./App.css";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (

    <div className={darkMode ? "dark-mode" : ""}>

     <button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    position: "fixed",
    top: "60px",
    right: "42px",
    zIndex: 1000,
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",

    backgroundColor: darkMode
      ? "black"
      : "white",

    color: darkMode
      ? "white"
      : "black",

    transition: "0.3s ease",
  }}
>
  {darkMode ? "☀️ Light" : "🌙 Dark"}
</button>

      <BrowserRouter>

        <Routes>
        

          <Route
            path="/"
            element={<Login />}
          />

          <Route
  path="/register"
  element={
    <Register
      darkMode={darkMode}
    />
  }
/>

          <Route
            path="/home"
            element={
              <Home
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            }
          />

          <Route
            path="/create"
            element={
              <CreatePost
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            }
          />

          <Route
            path="/claim/:id"
            element={
              <ClaimItem
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            }
          />
          <Route
  path="/view-claims/:id"
  element={<ViewClaims darkMode={darkMode}
                setDarkMode={setDarkMode}/>}
/>
          <Route
  path="/my-posts"
  element={
    <MyPosts
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  }
/>

        </Routes>

      </BrowserRouter>

    </div>
  );
}

export default App;