import { useBall } from "./useBall"

interface IBallProps {
  isGameStarted: boolean
}

export const Ball = ({ isGameStarted }: IBallProps) => {
  const { startingCoordX, startingCoordY } = useBall()



  return (
    <div
      className="w-4 h-4 bg-red-600 rounded-xl"
      style={{ position: "absolute", top: startingCoordY, left: startingCoordX }}
    />
  )
}
