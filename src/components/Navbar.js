import React from "react";
import { FaApple, FaSearch, FaShoppingBag, FaBars } from "react-icons/fa";
const navLink = [
  {
    name: "Store",
  },
  {
    name: "Mac",
  },
  {
    name: "iPad",
  },
  {
    name: "iPhone",
  },
  {
    name: "Watch",
  },
  {
    name: "AirPods",
  },
  {
    name: "TV & Home",
  },
  {
    name: "Entertaiment",
  },
  {
    name: "Accessories",
  },
  {
    name: "Support",
  },
  {
    icon: <FaSearch className="text-sm"/>,
  },
  {
    icon: <FaShoppingBag className="text-sm" />,
  },
];

const Navbar = () => {
  return (
    <nav className="bg-black text-gray-400 p-4 fixed top0- w-full z-50 " >
      <div className="flex justify-between items-center md:hidden">
        <FaApple className="text-2xl" />
        <div className="flex space-x-10  items-center font-light md:hidden">
          <FaSearch />
          <FaShoppingBag />
          <FaBars />
        </div>
      </div>
      <div>
        <ul className="hidden md:flex justify-center items-center text-xs space-x-10">
          <FaApple className="text-2xl"/>
          {navLink.map(function (link, index) {
            return (
              <li key={index}>
                <p>
                  {link.name} {link.icon}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
