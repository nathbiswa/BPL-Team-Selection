import React from "react";
import { FaFlag, FaUser } from "react-icons/fa";

const Card = ({Player}) => {
  return (
     <div className="card bg-base-100 shadow-sm">
                  <figure>
                    <img className="w-[400px] h-[250px] p-3 rounded-3xl"
                      src={Player.picture}
                      alt="Shoes" 
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">
                      <FaUser /> {Player.name}
                    </h2>
                    <div className="flex justify-between items-center">
                      <div className="flag-contry flex items-center gap-5">
                        <FaFlag />
                        <span>{Player.country}</span>
                      </div>
                      <button className="btn"> {Player.type}</button>
                    </div>
    
                    <div className="divider"></div>
    
                    <div className="card-actions justify-end items-center justify-center">
                      <p className="font-semibold text-x">Price: {Player.price}</p>
                      <button className="btn ">Choose Player</button>
                    </div>
                  </div>
                </div>
  );
};

export default Card;
