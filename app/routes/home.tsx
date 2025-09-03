import GameStatus from "./components/GameStatus";
import { games } from "./data/games";

export default function GameList() {
  return (
    <div>
    <h1 className="text-2xl text-center font-bold mb-4"> เกมมือถือที่มีคนจ่าย-ดาวน์โหลดมากสุด </h1> 
    <div className="max-w grid md:grid-cols-5 gap-6 p-4">
      {games.map((game) => (
        <div className="border rounded-2xl shadow-lg p-4">
          <img src={game.Cover} title={game.Name} className="w-full h-40 object-cover rounded-xl mb-3" />
          <h2 className="text-xl font-bold">{game.Name}</h2>
          <p className="text-sm text-gray-600">{game.Description}</p>
          <p className="mb-3 font-normal mt-2">Producer: {game.Producer}</p>
          <p className="mb-3 font-normal mt-2">Launch: {game.LaunchDate}</p>
          <p className="mb-3 font-normal mt-2">Rating: ⭐ {game.Rating}/10</p>
          <p className="mb-3 font-normal mt-2">Status: <GameStatus pricing={game.Pricing}/> </p>
          <a href={game.Source} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-purple-600 rounded-lg hover:bg-purple-700 focus:ring-4 focus:outline-none focus:ring-purple-300 dark:bg-purple-500 dark:hover:bg-purple-700 dark:focus:ring-purple-900">
             Download
          </a>
        </div>
      )
    )
  }
  </div>
</div>
  );
}
