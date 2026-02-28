import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Editprofile() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`,
        );
        setUser(res.data);
      } catch (err) {
        alert("Error: " + err.message);
      }
    };

    fetchUser();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(
        `https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`,
      );
      alert("Profile deleted");
      navigate("/");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`,
        user,
      );
      alert("Profile updated");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <>
      <div>
        <h2>Edit Profile</h2>

        <input
          type="text"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          type="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
      </div>
      <div>
        <button onClick={handleUpdate}>Update Profile</button>
        <button onClick={handleDelete}>Delete Profile</button>
      </div>
    </>
  );
}

export default Editprofile;
