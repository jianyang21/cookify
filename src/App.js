import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import LoginForm from "./LoginForm";    

function Home() {
  return (
    <div className="container">
      <h1>Cookify</h1>
      <p>Tell the bunch of food items you have</p>
      <p>What's your mood lately?</p>

      <input
        type="text"
        name="Recipe"
        placeholder="Enter the recipe ingredients"
      />

      <button>Get Recipes</button>

      <p className="login">
        Already a user? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
