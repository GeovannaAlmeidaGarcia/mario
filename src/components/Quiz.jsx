import { useState } from "react";
import "./Quiz.css";

function Quiz({ ponto, onClose, onAcerto }) {
  const [resposta, setResposta] = useState("");
  const [erro, setErro] = useState(false);

  const verificar = () => {
    if (resposta.toLowerCase().trim() === ponto.resposta) {
      onAcerto(ponto);
      onClose();
    } else {
      setErro(true);
    }
  };

  return (
    <div className="quiz-overlay">
      <div className="quiz-box">

        <h2 className="quiz-title">{ponto.nome}</h2>
        <p className="quiz-question">{ponto.pergunta}</p>

        <input
          className={`quiz-input ${erro ? "error" : ""}`}
          placeholder="Digite sua resposta..."
          value={resposta}
          onChange={(e) => {
            setResposta(e.target.value);
            setErro(false);
          }}
        />

        {erro && <span className="quiz-error">❌ Resposta incorreta</span>}

        <button className="quiz-btn" onClick={verificar}>
          Responder
        </button>

        <button className="quiz-close" onClick={onClose}>
          Fechar
        </button>

      </div>
    </div>
  );
}

export default Quiz;