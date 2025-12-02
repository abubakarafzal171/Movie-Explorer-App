import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-gray-900 shadow-2xl text-white w-full
     h-[8vh] flex justify-between items-center px-10">
      <div className="logo">
        <Link to={'/'} className="text-xl md:text-3xl lg:text-4xl font-serif ">
          Movie <span>Explorer</span>
        </Link>
      </div>
      <div className="links flex items-center justify-center gap-6 text-lg text-amber-300 font-bold px-10">
        <Link to="/">Home</Link>
      </div>
    </div>
  );
};

export default Navbar;
