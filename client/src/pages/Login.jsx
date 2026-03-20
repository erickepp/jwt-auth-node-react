import api from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import { darkStyles } from "../styles/darkStyles";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const response = await api.post('/auth/login', formData, { withCredentials: true });
      alert(response.data.message);
      navigate("/profile");
    } catch (error) {
      alert(error.response?.data?.error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            style={styles.input}
            required
          />

          <button type="submit" style={styles.primaryButton}>
            Iniciar sesión
          </button>
        </form>

        <button
          style={styles.secondaryButton}
          onClick={() => navigate("/signup")}
        >
          Crear cuenta
        </button>
      </div>
    </div>
  );
}

const styles = darkStyles();

export default Login;
