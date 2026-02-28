import { Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import Read from "./components/read";
import Create from "./components/create";
import Edit from "./components/edit";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Profile from "./components/Profile";
import EditProfile from "./components/Editprofile";

function App() {
  return (
    <DataProvider>
      <Routes>
        <Route path="/read/:id" element={<Read />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/home" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/Editprofile/:id" element={<EditProfile />} />
      </Routes>
    </DataProvider>
  );
}

export default App;
