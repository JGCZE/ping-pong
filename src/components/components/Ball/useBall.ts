
const startingCoordY = 312
const startingCoordX = 312

export const useBall = () => {

  const randomNumber = Math.floor((Math.random() * 10))

  const moveAxisX = +1

  return {
    randomNumber,
    startingCoordX,
    startingCoordY
  }
}
