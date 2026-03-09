import { useNavigate } from "react-router-dom";
import { darkStyles } from "../styles/darkStyles";
import { publicApi } from "../api/apiClient";

function Signup() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const response = await publicApi.post('/users', formData);
      alert(response.data.message);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Crear Cuenta</h2>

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
            Crear cuenta
          </button>
        </form>

        <button
          style={styles.secondaryButton}
          onClick={() => navigate("/")}
        >
          Volver al login
        </button>
      </div>
    </div>
  );
}

const styles = darkStyles();

export default Signup;
