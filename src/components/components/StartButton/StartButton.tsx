interface IStartButtonProps {
  startGame: () => void;
}

export const StartButton = ({ startGame }: IStartButtonProps) => (
  <button className="bg-green-700 p-4 rounded-2xl h-16" onClick={startGame}>StartButton</button>
)

