// Result.jsx
export default function Result({ score, total, onRestart }) {
  const percent = Math.round((score / total) * 100);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Resultado do Quiz</h2>
      <p style={styles.text}>
        Você acertou {score} de {total} perguntas!
      </p>
      <p style={styles.text}>Sua pontuação: {percent}%</p>

      {percent === 100 ? (
        <p style={styles.congrats}>
          Parabéns! Você é um verdadeiro mestre da magia ✨
        </p>
      ) : percent >= 70 ? (
        <p style={styles.congrats}>
          Muito bom! Você conhece bem o mundo mágico 🌟
        </p>
      ) : (
        <p style={styles.congrats}>
          Continue praticando! A magia está em você 🧙‍♀️
        </p>
      )}

      {/* 🔹 Botão para reiniciar */}
      <button style={styles.button} onClick={onRestart}>
        Jogar novamente
      </button>
    </div>
  );
}

const styles = {
  container: { marginTop: "2rem", textAlign: "center" },
  title: { fontSize: "1.8rem", color: "#6a1b9a" },
  text: { fontSize: "1.2rem" },
  congrats: { fontSize: "1.2rem", fontWeight: "bold", color: "#4a148c" },
  button: {
    marginTop: "1rem",
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    backgroundColor: "#6a1b9a",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
