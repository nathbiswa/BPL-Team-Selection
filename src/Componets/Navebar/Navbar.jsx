import React from "react";
import logo from "../../assets/logo.png";
import coin from "../../assets/Currency.png";

const Navbar = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="navbar bg-base-100  flex justify-between items-center">
        <div className="flex-1">
          <a className=" text-xl">
            <img src={logo} alt="" />
          </a>
        </div>

        <div className="mr-14 text-xl font-bold">
          <ul className="flex justify-center items-center gap-6 text-[#131313]">
            <li>Home</li>
            <li>Fixture</li>
            <li>Teams</li>
            <li>Schedule</li>
          </ul>
        </div>

        <div className="flex-none">
          <button className="btn flex gap-3">
            <div className="countd text-3xl font-bold">0</div>
            <h2 className="font-semibold text-xl">Coin</h2>
            <div className="icon ">
              <img src={coin} alt="" className="w-[30px]"/>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
