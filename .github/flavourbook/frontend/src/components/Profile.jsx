import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Profile.css";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {

  const { islogin, setIslogin  ,userId, setUserId,
          userEmail, setUserEmail,
          userName, setUserName,
          userToken, setUserToken } = useContext(AuthContext);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("name") || userName;
    const email = localStorage.getItem("email") ||userEmail;
    setUserData({ name, email });
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/'); // Route to home
    setTimeout(() => {
      window.location.reload(); // Refresh after navigation
    }, 100); // Delay to allow routing
  };

  return (
    <div className="profile-container-unique">
      <img
        src="https://static.vecteezy.com/system/resources/previews/005/544/718/original/profile-icon-design-free-vector.jpg"
        alt="Profile"
        className="profile-image-unique"
      />
      <h2 className="profile-name-unique">{userData.name}</h2>
      <p className="profile-email-unique">{userData.email}</p>
      <button className="profile-logout-btn-unique" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
