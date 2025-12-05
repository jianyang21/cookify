import React, { useState } from "react";
import "./LoginForm.css";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();   // stop page refresh

    const validUser = "Shakthi";
    const validPass = "12345678";

    if (username === validUser && password === validPass) {
      alert("Login Successful");
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <br />
        <input 
          type="text" 
          id="username" 
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <label htmlFor="password">Password</label>
        <br />
        <input 
          type="password" 
          id="password" 
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default LoginForm;
