import { useState } from "react";
import Home from "./pages/Home";
import Instructions from "./pages/Instructions";
import Game from "./pages/Game";

function App() {
  const [screen, setScreen] = useState("home");

  return (
    <>
      {screen === "home" && (
        <Home onStart={() => setScreen("instructions")} />
      )}

      {screen === "instructions" && (
        <Instructions onNext={() => setScreen("game")} />
      )}

      {screen === "game" && <Game />}
    </>
  );
}

export default App;