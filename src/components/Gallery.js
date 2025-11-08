import React from "react";
import airpods from "./assests/images/airpods.jpeg";
import watch from "./assests/images/watch.jpeg";
import watches from "./assests/images/watchs.jpeg";
import macm4 from "./assests/images/m4.jpeg";
import ipaid from "./assests/images/ipad.jpeg";
import trade from "./assests/images/trade.jpeg";

const Gallery = () => {
  return (
    <header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="text-center pt-10 flex flex-col items-center justify-center p-8 mt-2">
          <h1 className="text-3xl">
             WATCH <a href="./">SERIES</a>{" "}
          </h1>
          <p className="text-2xl">The ultimate watch for a healthy life</p>
          <div className="space-x-5 mt-3">
            <button className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={watch} alt="watch"></img>  
        </div>
        <div className="text-center bg-black text-white pt-10 flex flex-col items-center justify-center p-8 mt-2">
          <h1 className="text-3xl font-bold">iPad Pro</h1>
          <p className="text-2xl">Advanced AI performance</p>
          <p className="text-2xl">and game-changing capabilities</p>
          <div className="space-x-5 mt-3">
            <button  className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={ipaid} alt="ipaid"></img>
        </div>
        <div className="text-center bg-gray-100 pt-10 flex flex-col items-center justify-center p-8">
          <h1 className="text-3xl">AirPods pro 3</h1>
          <p className="text-2xl">The world's best in-ear</p>
          <p className="text-2xl">Active Noise Cancellation.</p>
          <div className="space-x-5 mt-3">
            <button  className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={airpods} alt="aipods"></img>
        </div>
        <div className="text-center pt-10 flex flex-col items-center justify-center p-8">
          <h1 className="text-3xl">
             WATCH <a href="./">SE</a>{" "}
          </h1>
          <p className="text-2xl">Walk it Talk it.Track it.Love.</p>
          <div className="space-x-5 mt-3">
            <button  className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={watches} alt="watches"></img>
        </div>
        <div className="text-center bg-sky-100 pt-10 flex flex-col items-center justify-center p-8">
          <h1 className="text-3xl">MacBook Air</h1>
          <p className="text-2xl">Sky bule color.</p>
          <p className="text-2xl">Sky high performance with M4.</p>
          <div className="space-x-5 mt-3">
            <button  className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={macm4} alt="macm4"></img>
        </div>
        <div className="text-center pt-10 flex flex-col items-center justify-center p-8">
          <h1 className="text-3xl"> Trade In</h1>
          <p className="text-2xl">Upgrade and save.</p>
          <p className="text-2xl">It's that easy.</p>
          <div className="space-x-5 mt-3">
            <button  className="border border-blue-500 px-4 py-1 rounded-full text-white bg-blue-600 text-sm hover:bg-blue-500 transition">Learn more</button>
            <button className="border border-blue-500 px-3 py-1 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">Buy</button>
          </div>
          <img src={trade} alt="trade"></img>
        </div>
      </div>
    </header>
  );
};

export default Gallery;
