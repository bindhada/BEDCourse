import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/profile",
          { withCredentials: true }
        );
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div>
        <div style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: "#ddd"
        }} />
        <div style={{
          width: 180,
          height: 20,
          backgroundColor: "#ddd",
          marginTop: 15
        }} />
        <div style={{
          width: 220,
          height: 15,
          backgroundColor: "#eee",
          marginTop: 10
        }} />
      </div>
    );
  }

  if (!user) return <p>Not logged in.</p>;

  return (
    <div>
      <h2>Hello {user.nickname || user.name}</h2>

      <p>{user.email}</p>

      {user.picture && (
        <img
          src={user.picture}
          alt="Profile"
          style={{
            width: 80,
            borderRadius: "50%"
          }}
        />
      )}

      <p>
        <a href="http://localhost:3000/logout">Logout</a>
      </p>
    </div>
  );
};

export default Profile;