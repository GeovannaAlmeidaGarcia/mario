import { useState } from "react";
import { pontos } from "../data/pontos";
import Quiz from "../components/Quiz";

function Game() {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [quizAberto, setQuizAberto] = useState(false);
  const [pistas, setPistas] = useState([]);

  const pontoAtual = pontos[indiceAtual];

  const handleAcerto = (ponto) => {
    setPistas([...pistas, ponto.pista]);
    setIndiceAtual(indiceAtual + 1);
  };

  return (
    <div>
      <h2>🎮 Fase do Mario</h2>

      {indiceAtual < pontos.length ? (
        <div>
          <h3>{pontoAtual.nome}</h3>

          <button onClick={() => setQuizAberto(true)}>
            🧠 Desbloquear Desafio
          </button>
        </div>
      ) : (
        <h2>🏆 Todos os desafios concluídos!</h2>
      )}

      {/* QUIZ */}
      {quizAberto && (
        <Quiz
          ponto={pontoAtual}
          onClose={() => setQuizAberto(false)}
          onAcerto={handleAcerto}
        />
      )}

      {/* PISTAS */}
      <div style={{ marginTop: 20 }}>
        <h3>🎁 Pistas coletadas:</h3>
        {pistas.map((p, i) => (
          <span key={i} style={{ marginRight: 10 }}>
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Game;