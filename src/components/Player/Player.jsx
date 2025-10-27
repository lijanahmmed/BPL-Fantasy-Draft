import { faFlag, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";



const Player = ({player, selectedPlayer}) => {
    const {id, player_img, Players_name, nationality, role, batting_style, bowling_style, price} = player;
    
    return (
        <div>
           <div className="p-3 border-2 rounded-xl space-y-2">
            <div>
               <img className="h-56 w-full object-cover object-top border rounded-lg" src={player_img} alt="" />
            </div>
            <div className="flex gap-2 text-center items-center">
            <div>
            <FontAwesomeIcon icon={faUser} />
            </div>
                <p className="text-lg font-extrabold"> {Players_name}</p>
            </div>
            <div className="flex justify-between">
               <div className="flex gap-2 text-center items-center">
               <FontAwesomeIcon icon={faFlag} />
               <p>{nationality}</p>
               </div>
                <p>{role}</p>
            </div>
            <hr />
            <h3 className="font-bold">Rating</h3>
            <div className="flex justify-between">
                <p className="text-xs">{batting_style}</p>
                <p className="text-xs">{bowling_style}</p>
            </div>
            <div className="flex justify-between text-center items-center">
                <p className="text-xs">Price: ${price}</p>
                <button onClick={() =>selectedPlayer(player)} className="btn border p-2 text-xs">Choose Player</button>
            </div>
              
           </div>
        </div>
    );
};

export default Player;