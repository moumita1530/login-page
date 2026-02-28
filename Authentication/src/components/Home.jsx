import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`https://68e53f8521dd31f22cc11fee.mockapi.io/user/${id}`)
      .then((res) => {
        setUser(res.data);
      });
  }, [id]);

  return (
    <div>
      <h2>Home Page</h2>
      {user && <h3>Welcome {user.username}</h3>}
    </div>
  );
}

export default Home;
