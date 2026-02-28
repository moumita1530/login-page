import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(
        "https://68e53f8521dd31f22cc11fee.mockapi.io/user",
      );

      const validUser = res.data.find(
        (user) => user.username === username && user.password === password,
      );

      if (validUser) {
        localStorage.setItem("isAuth", "true"); //isAuth is the key and true is the value
        //json web token
        alert("Login Successful");
        navigate(`/read/${validUser.id}`);
      } else {
        alert("Invalid Credentials");
      }
    } catch (err) {
      alert("Error: " + err);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input type="submit" value="Login" />
    </form>
  );
}

export default Login;
