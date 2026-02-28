import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      // Check if user already exists
      const res = await axios.get(
        "https://68e53f8521dd31f22cc11fee.mockapi.io/user",
      );

      const userExists = res.data.find((user) => user.username === username);

      if (userExists) {
        alert("User already exists!");
        return;
      }

      // Create new user
      await axios.post("https://68e53f8521dd31f22cc11fee.mockapi.io/user", {
        username,
        email,
        password,
      });

      alert("Signup Successful!");
      navigate("/login");
    } catch (err) {
      alert("Error: " + err);
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input type="submit" value="Signup" />
    </form>
  );
}

export default Signup;
