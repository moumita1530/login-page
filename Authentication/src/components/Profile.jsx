import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState({});
  const { id } = useParams();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`,
        );
        setUser(res.data);
        console.log(res.data);
      } catch (err) {
        alert("Error: " + err);
      }
    };
    fetchUser();
  }, [id]);
  return (
    <div>
      <h2>Profile</h2>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  );
}

export default Profile;
