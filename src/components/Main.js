import React from "react";
import macbook from "./assests/images/macbook.jpeg";

const Main = () => {
  return (
    <header className="relative bg-black text-white flex flex-col items-center justify-center pt-24 pb-12">
      <div className="text-center z-10">
        <h1 className="text-5xl font-semibold mb-2">MacBook Pro 14"</h1>
        <p className="text-2xl text-gray-300 mb-4">Supercharged by M5.</p>
        <div className="flex justify-center space-x-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-lg transition">
            Learn more
          </button>
          <button className="border border-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2 rounded-full text-lg transition">
            Buy
          </button>
        </div>
      </div>

      <div className="mt-12">
        <img
          src={macbook}
          alt="MacBook Pro"
          className="w-full max-w-4xl mx-auto"
        />
      </div>
    </header>
  );
};

export default Main;
