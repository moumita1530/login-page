import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { DataContext } from "../context/DataContext";
import { useParams } from "react-router-dom";

function Read() {
  const [apiData, setApiData] = useState([]); //crud data
  const { id } = useParams();
  const [loggedUser, setLoggedUser] = useState(null); //user data
  const { setSelectedUser } = useContext(DataContext);

  const getData = async () => {
    try {
      const res = await axios.get(
        "https://68e53f8521dd31f22cc11fee.mockapi.io/crud",
      );
      setApiData(res.data);
    } catch (error) {
      alert("Error: " + error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://68e53f8521dd31f22cc11fee.mockapi.io/crud/${id}`,
      );
      getData();
    } catch (error) {
      alert("Error: " + error);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`,
        );
        setLoggedUser(res.data);
      } catch (error) {
        alert("User Fetch Error: " + error.message);
      }
    };
    if (id) {
      fetchUser();
    }
    getData();
  }, [id]);

  return (
    <>
      <h1>Crud: Read</h1>

      <Link to="/create">
        <button>Create Data</button>
      </Link>
      <div>{loggedUser && <h2>Welcome {loggedUser.username}</h2>}</div>
      <div>
        <Link to={`/profile/${loggedUser?.id || 0}`}>
          <button>Go to profile</button>
        </Link>
      </div>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Password</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {apiData.map((data) => (
            <tr key={data.id}>
              <td>{data.id}</td>
              <td>{data.name}</td>
              <td>{data.age}</td>
              <td>{data.email}</td>
              <td>{data.password}</td>

              <td>
                <Link to="/edit">
                  <button onClick={() => setSelectedUser(data)}>Edit</button>
                </Link>
              </td>

              <td>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure?")) {
                      handleDelete(data.id);
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Read;
