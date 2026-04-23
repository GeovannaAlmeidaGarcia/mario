import { useState } from "react";
import Home from "./pages/Home";
import Instructions from "./pages/Instructions";
import Game from "./pages/Game";

function App() {
  const [screen, setScreen] = useState("home");

  // 🔁 Funções de navegação (melhor organização)
  const goToHome = () => setScreen("home");
  const goToInstructions = () => setScreen("instructions");
  const goToGame = () => setScreen("game");

  return (
    <div className="app-container">
      {screen === "home" && (
        <Home onStart={goToInstructions} />
      )}

      {screen === "instructions" && (
        <Instructions 
          onNext={goToGame} 
          onBack={goToHome} 
        />
      )}

      {screen === "game" && (
        <Game onExit={goToHome} />
      )}
    </div>
  );
}

export default App;