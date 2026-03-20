import api from "../api/apiClient";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('/users/me', { withCredentials: true });
        alert(response.data.message);
        setUser(response.data.user);
      } catch (error) {
        alert(error.response?.data?.error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Perfil</h2>

        <p style={styles.username}>
          Usuario: <span style={styles.highlight}>{user?.username || "No autenticado"}</span>
        </p>

        <button
          style={styles.button}
          onClick={async () => {
            try {
              await api.post('/auth/logout', {}, { withCredentials: true });
              navigate('/login');
            } catch (error) {
              alert(error.response?.data?.error);
            }
          }}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#121212",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    backgroundColor: "#1e1e1e",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
    textAlign: "center",
    width: "300px",
  },
  title: {
    marginBottom: "20px",
  },
  username: {
    marginBottom: "30px",
    fontSize: "18px",
  },
  highlight: {
    color: "#4fc3f7",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#ff5252",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.2s",
  },
};

export default Profile;
