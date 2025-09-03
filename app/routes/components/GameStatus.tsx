export default function GameStatus({ pricing }: any) {
  if (pricing === 10) {
    return "Free"
  } else {
    return "Paid"
  }
}