import { useState } from "react";
import { Ball } from "./components/Ball/Ball";
import { StartButton } from "./components/StartButton/StartButton";

const checkMaxCoords = (coord: number) => {
  console.log(">>", coord)
  if (coord < 1 || coord > 639) {
    return coord - 4
  }

  return coord + 4
}


export const PlayGround = () => {
  const [isGameRunning, setIsGameRunning] = useState(false)
  const [coordX, setCoordX] = useState(312)
  const [coordY, setCoordY] = useState(312)

  const startGame = () => {
    setIsGameRunning(true)

    setInterval(() => {
      console.log("interval")
      setCoordX((prev) => {
        // I have to switch direction
        const newCoord = checkMaxCoords(prev)
        console.log("X", newCoord)
        return newCoord
      }
      )
      setCoordY(prev => checkMaxCoords(prev))

    }, 100)
  }

  console.log("X", coordX)

  return (
    <div className="w-160 h-160 bg-blue-200 relative ml-20 border flex justify-center items-center">

      {isGameRunning && <Ball isGameRunning={isGameRunning} coordX={coordX} coordY={coordY} />}

      {!isGameRunning && <StartButton startGame={startGame} />}
    </div>
  )
}