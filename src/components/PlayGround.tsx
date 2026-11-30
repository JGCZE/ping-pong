import { useState } from "react";
import { Ball } from "./components/Ball/Ball";
import { StartButton } from "./components/StartButton/StartButton";


export const PlayGround = () => {
  const [isGameStarted, setIsGameStarted] = useState(false)

  const startGame = () => {
    setIsGameStarted(true)
  }

  console.log(isGameStarted)

  return (
    <div className="w-160 h-160 bg-blue-200 relative ml-20 border">

      <Ball isGameStarted={isGameStarted} />

      {!isGameStarted && <StartButton startGame={startGame} />}
    </div>
  )
}