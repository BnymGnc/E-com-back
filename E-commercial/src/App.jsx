import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Shop from "./Pages/Shop";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Admin from "./Pages/Admin";
import PrivateRoute from "./Components/PrivateRoute";
import ShowProduct from "./Pages/ShowProduct";
import Basket from "./Pages/Basket";
import Profile from "./Pages/Profile";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [userName, setUserName] = useState(localStorage.getItem("name") || "");

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} userName={userName} setIsLoggedIn={setIsLoggedIn} setUserName={setUserName} />
      <Routes>
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUserName={setUserName} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={
          <PrivateRoute>
            <Shop />
          </PrivateRoute>
        } />
        <Route path="/admin" element={
          <PrivateRoute role="admin">
            <Admin />
          </PrivateRoute>
        } />
        <Route path="/basket" element={
          <PrivateRoute>
            <Basket />
          </PrivateRoute>} />
        <Route path="/product/:id" element={
          <PrivateRoute>
            <ShowProduct />
          </PrivateRoute>} />
        <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "50px" }}>Page Not Found 404!</h2>} />
        <Route path="/profil" element={
          <PrivateRoute>
            <Profile></Profile>
           
          </PrivateRoute>} />

      </Routes>

    </div>
  );
}

export default App;