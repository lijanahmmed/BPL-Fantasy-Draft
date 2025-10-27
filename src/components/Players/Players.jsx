import { useEffect, useState } from "react";
import Player from "../Player/Player";

const Players = ({ selectedPlayer }) => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("players.json")
      .then((res) => res.json())
      .then((data) => setPlayers(data));
  }, []);

  return (
    <div className="mt-10">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {players.map((p) => (
          <Player
            key={p.id}
            selectedPlayer={selectedPlayer}
            player={p}
          ></Player>
        ))}
      </div>
    </div>
  );
};

export default Players;
