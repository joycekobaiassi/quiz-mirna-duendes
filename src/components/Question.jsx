// Question.jsx
export default function Question({ data, onAnswer, number, total }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.question}>
        {number}. {data.question}
      </h2>
      <div style={styles.options}>
        {data.options.map((option, idx) => (
          <button
            key={idx}
            style={styles.button}
            onClick={() => onAnswer(option.text || option)}
          >
            {option.text || option}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "200px", // força altura mínima da área da pergunta
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },
  question: {
    fontSize: "1.3rem",
    color: "#4a148c",
    textAlign: "center",
    minHeight: "60px", // altura mínima para perguntas curtas
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "1rem",
  },
  button: {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    backgroundColor: "#6a1b9a",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    minWidth: "200px", // força largura mínima
    textAlign: "center",
  },
};
