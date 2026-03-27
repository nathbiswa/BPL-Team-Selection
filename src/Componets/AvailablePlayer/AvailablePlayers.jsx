import React from "react";
import Card from "../Card/Card";


const AvailablePlayers = ({ PlayersData }) => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-5">
        {PlayersData.map((Player) => {
          return (
            // <div className="card bg-base-100 shadow-sm">
            //   <figure>
            //     <img
            //       src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            //       alt="Shoes"
            //     />
            //   </figure>
            //   <div className="card-body">
            //     <h2 className="card-title">
            //       <FaUser /> {Player.name}
            //     </h2>
            //     <div className="flex justify-between items-center">
            //       <div className="flag-contry flex items-center gap-5">
            //         <FaFlag />
            //         <span>{Player.country}</span>
            //       </div>
            //       <button className="btn"> {Player.type}</button>
            //     </div>

            //     <div className="divider"></div>

            //     <div className="card-actions justify-end items-center justify-center">
            //       <p className="font-semibold text-x">Price: {Player.price}</p>
            //       <button className="btn ">Choose Player</button>
            //     </div>
            //   </div>
            // </div>
            <Card Player={Player}/>
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayers;
