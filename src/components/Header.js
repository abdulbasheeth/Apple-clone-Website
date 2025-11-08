import React from "react";
import iphoneair from "./assests/images/iphoneair.jpeg";
import iphoneairslide from "./assests/images/iphoneairslide .jpeg";

const Header = () => {
  return (
    <header className="bg-gray-50  flex flex-col items-center justify-center pt-24 pb-12">
      <div className="text-center  w-full cursor-pointer">
        <h1 className="text-3xl font-medium md:text-5xl">iPhone Air</h1>
        <p className="text-xl">The thinnest iPhone ever.</p>
        <p className="text-xl">With the power of pro inside.</p>

        <div className="space-x-5 mt-2">
          <button className="bg-blue-600 px-4 py-2 text-sm rounded-full text-white hover:bg-blue-500 transition">
            Learn more
          </button>
          <button className="border border-blue-500 px-3 py-1 rounded-full text-sm text-blue-500 hover:bg-blue-600 hover:text-white transition-all duration-100">
            Buy
          </button>
        </div>

        <div className="flex justify-center md:hidden mt-6">
          <img src={iphoneair} alt="iphoneair" />
        </div>

        <div className="hidden md:block mt-6">
          <img
            src={iphoneairslide}
            alt="impor"
            className="w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
