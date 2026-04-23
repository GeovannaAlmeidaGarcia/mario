import "./Instructions.css";


function Instructions({ onNext }) {
  const steps = [
    { icon: "📍", text: "Aproxime-se dos pontos no mapa" },
    { icon: "🧠", text: "Responda os desafios" },
    { icon: "🎁", text: "Colete pistas escondidas" },
    { icon: "🧩", text: "Organize no inventário" },
    { icon: "🏆", text: "Resolva o enigma final" },
    { icon: "🔍", text: "Analise tudo com muita atenção" },
  ];

  return (
    <div className="instructions">
      <h2>🎮 Como Jogar</h2>

      <div className="cards">
        {steps.map((step, index) => (
          <div className="card" key={index}>
            <span className="icon">{step.icon}</span>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <button onClick={onNext}>🚀 Começar</button>
    </div>
  );
}

export default Instructions;