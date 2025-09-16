import React, { useEffect, useState } from "react";
import axios from "axios";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import "../style.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!auth.currentUser) return;
      const uid = auth.currentUser.uid;

      const res = await axios.get(`http://localhost:5000/api/auth/${uid}`);
      setUserData(res.data.user);
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (!userData) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <img
          src={
            userData.photoUrl ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="Profile"
          className="dashboard-profile-pic"
        />
        <h2>Welcome, {userData.name || userData.email}</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
