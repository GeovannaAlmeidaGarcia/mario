import { useState } from "react";

import Home from "./pages/Home";
import Instructions from "./pages/Instructions";
import Game from "./pages/Game";

import "./App.css";

function App() {

  const [screen, setScreen] =
    useState("home");

  function goToHome() {
    setScreen("home");
  }

  function goToInstructions() {
    setScreen("instructions");
  }

  function goToGame() {
    setScreen("game");
  }

  return (

    <main className="app-container">

      {screen === "home" && (

        <Home
          onStart={goToInstructions}
        />

      )}

      {screen === "instructions" && (

        <Instructions
          onNext={goToGame}
          onBack={goToHome}
        />

      )}

      {screen === "game" && (

        <Game
          onExit={goToHome}
        />

      )}

    </main>
  );
}

export default App;