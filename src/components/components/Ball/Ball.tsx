import { useBall } from "./useBall"

interface IBallProps {
  isGameRunning: boolean
  coordX: number
  coordY: number
}

export const Ball = ({ isGameRunning, coordX, coordY }: IBallProps) => {
  // const { startingCoordX, startingCoordY } = useBall()





  return (
    <div
      className="w-4 h-4 bg-red-600 rounded-xl"
      style={{ position: "absolute", top: coordY, left: coordX }}
    />
  )
}
