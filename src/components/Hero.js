import React from "react";
import iphone1 from "./assests/images/iphone1.jpeg";
import iphone2 from "./assests/images/iphoneslide.jpeg";

const Hero = () => {
  return (
    <header className="bg-black pt-10 pb-12">
      <div className="text-center text-white cursor-pointer">
        <h1 className="p-2 text-3xl font-bold md:text-5xl">iPhone 17 P</h1>
        <p className="text-xl md:text-2xl mt-2">All out Pro</p>
        <div className="flex justify-center space-x-5 itro</h1>ems-center mt-5">
          <button className="bg-blue-500 px-4 py-2 rounded-full text-xs p-1 hover:bg-blue-600 md:text-xl">
            Learn more
          </button>
          <button className="border border-blue-500 px-4 py-1 rounded-full text-sm text-blue-500 hover:bg-blue-600 hover:text-white md:text-xl">
            Buy
          </button>
        </div>
        <div className="flex justify-center md:hidden">
          <img src={iphone1} alt="iphone17pro" className=""></img>
        </div>
        <div className="flex justify-center hidden md:flex">
          <img src={iphone2} alt="slideimage" width="70%"></img>
        </div>
      </div>
    </header>
  );
};

export default Hero;
