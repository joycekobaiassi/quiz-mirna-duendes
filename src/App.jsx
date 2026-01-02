// App.jsx
import Quiz from "./components/Quiz";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Quiz Mirna Duendes 🧚‍♀️</h1>
      <p style={styles.subtitle}>Descubra seu mundo mágico!</p>
      <Quiz />
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "2rem",
    backgroundColor: "#f0f8ff",
    minHeight: "100vh",
  },
  title: {
    fontSize: "2.5rem",
    color: "#6a1b9a",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#4a148c",
    marginBottom: "2rem",
  },
};

export default App;
