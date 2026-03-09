function darkStyles() {
  return {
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
      width: "300px",
      textAlign: "center",
    },
    title: {
      marginBottom: "20px",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #333",
      backgroundColor: "#2c2c2c",
      color: "#fff",
    },
    primaryButton: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#4fc3f7",
      color: "#000",
      fontWeight: "bold",
      cursor: "pointer",
      marginBottom: "10px",
    },
    secondaryButton: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#333",
      color: "#fff",
      cursor: "pointer",
    },
  };
}

export { darkStyles };
