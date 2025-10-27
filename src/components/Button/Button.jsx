import { useState } from "react";
import Players from "../Players/Players";
import Selected from "../Selected/Selected";
import Header from "../Header/Header";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Button = ({ active, handleActive, addActive }) => {
  const [selected, setSelected] = useState([]);
  const [balance, setBalance] = useState(0);

  const claimCoin = () => {
    setBalance(balance + 5000000);
    toast.success("Credit added to your account!");
  };

  const remainingBalance = (price) => {
    setBalance(balance - price);
  };

  const addBalance = (id) => {
    const player = selected.find((p) => p.id == id);
    setBalance(balance + player.price);
  };

  const deletePlayer = (id) => {
    addBalance(id);
    const removePlayer = selected.filter((p) => p.id != id);
    setSelected(removePlayer);
    toast.info("Player removed!");
  };

  const selectedPlayer = (player) => {
    const isExist = selected.find((p) => p.id == player.id);
    const limit = selected.length;
    console.log(limit);
    if (isExist) {
      return toast.warn("Player already selected!!");
    }
    if (limit >= 6) {
      return toast.warn("Can't selected any player");
    }
    if (balance < player.price) {
      return toast.error(
        "Not enough money to buy this player. Claim some credit!"
      );
    } else {
      remainingBalance(player.price);
      const newPlayer = [...selected, player];
      setSelected(newPlayer);
      toast.success("This player is selected");
    }
  };

  return (
    <div>
      <Header balance={balance} claimCoin={claimCoin}></Header>
      <div className="w-10/12 mx-auto mt-10 pb-56">
        <div className="flex justify-between items-center text-center">
          <div className="flex">
            <div>
              <h4 className="text-lg md:text-2xl font-bold md:font-extrabold">
                {active
                  ? "Available Players"
                  : `Selected player  (${selected.length}/6)`}
              </h4>
            </div>
          </div>
          <div className="flex">
            <button
              onClick={() => handleActive(true)}
              className={`${
                active
                  ? "btn border p-3 bg-yellow-300 font-bold rounded-lg"
                  : "btn border p-3 rounded-lg"
              }`}
            >
              Available
            </button>
            <button
              onClick={() => handleActive(false)}
              className={`${
                active
                  ? "btn border p-3 rounded-lg"
                  : "btn border p-3 bg-yellow-300 font-bold  rounded-lg"
              }`}
            >
              Selected ({selected.length})
            </button>
          </div>
        </div>
        {active ? (
          <Players selectedPlayer={selectedPlayer}></Players>
        ) : (
          <Selected
            selected={selected}
            deletePlayer={deletePlayer}
            addActive={addActive}
          ></Selected>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Button;
