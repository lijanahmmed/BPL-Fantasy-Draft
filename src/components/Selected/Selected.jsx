import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Players from "../Players/Players";


const Selected = ({selected, deletePlayer, addActive}) => {
    
    return (
        <div className="mt-10 space-y-5">
            {
                selected.map((player) => (
                <div className="flex justify-between items-center" key={player.id}>
                    <div className="flex gap-5 items-center">
                    <div>
                        <img className="w-20 w-20 rounded-xl object-cover object-top" src={player.player_img} alt=""/>
                    </div>
                    <div>
                        <p className="text-lg font-extrabold">{player.Players_name}</p>
                        <p className="text-xs">{player.role}</p>
                        <p className="text-xs">Price: {player.price}</p>
                    </div>
                    </div>
                    <div>
                    <button onClick={() => deletePlayer(player.id)}><FontAwesomeIcon icon={faTrash} /></button>
                    </div>
                </div>
                ))
            }
            

            <button onClick={addActive} className='btn bg-yellow-300 text-black border p-4 rounded-xl'>Add More Player</button>
            
        </div>
    );
};

export default Selected;