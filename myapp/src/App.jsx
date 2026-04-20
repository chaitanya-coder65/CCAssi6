import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚀 React + Vite App</h1>

      <p style={styles.subtitle}>
        Your project is running successfully!
      </p>

      <button
        style={styles.button}
        onClick={() => setCount(count + 1)}
      >
        Clicked {count} times
      </button>

      <div style={styles.box}>
        <h2>Next Steps</h2>
        <ul>
          <li>Edit <code>src/App.jsx</code></li>
          <li>Create components</li>
          <li>Start your project 🚀</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial",
  },
  title: {
    fontSize: "40px",
    color: "#646cff",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#646cff",
    color: "white",
    cursor: "pointer",
  },
  box: {
    marginTop: "30px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    width: "300px",
    marginInline: "auto",
  },
};

export default App;