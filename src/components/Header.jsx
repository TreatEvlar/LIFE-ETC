import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { AiOutlineGift } from "react-icons/ai";
import { IoBagCheckOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <header className="w-full px-4 sm:px-6 md:px-70 py-4 md:py-7 relative">

      <div className="container mx-auto flex justify-between items-center">

        <div className="flex gap-3">
          <button
            className="text-black flex items-center gap-1"
            onClick={() => setIsSearchVisible(!isSearchVisible)}
          >
            <IoIosSearch className="text-xl cursor-pointer" />
          </button>
        </div>

        <div className="hidden md:flex gap-3">
          <a href="#" className="text-black flex items-center gap-3"><FaUserCircle className="text-xl" />Log In</a>
          <a href="#" className="text-black flex items-center gap-3">
            <AiOutlineGift className="text-2xl" />
            <IoBagCheckOutline className="text-2xl" />
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <AiOutlineGift className="text-2xl cursor-pointer" />
          <IoBagCheckOutline className="text-2xl cursor-pointer" />
          <button className="text-black text-2xl" onClick={() => setIsNavOpen(!isNavOpen)}>
            <GiHamburgerMenu />
          </button>
        </div>
      </div>

      <div className="container mx-auto flex justify-center py-4">
        <h1 className="text-black text-3xl sm:text-4xl md:text-4xl font-medium text-center">Life Etc</h1>
      </div>

      <div className="hidden md:flex container mx-auto justify-center gap-10 py-2">
        <a href="#" className="text-black">Shop</a>
        <a href="#" className="text-black">About</a>
        <a href="#" className="text-black">Journal</a>
        <a href="#" className="text-black">Contact</a>
      </div>

      {isNavOpen && (
        <div className="absolute top-full right-0 w-3/4 bg-white shadow-md flex flex-col items-start py-4 px-6 gap-4 z-50 md:hidden">
          <a href="#" className="text-black text-lg">Shop</a>
          <a href="#" className="text-black text-lg">About</a>
          <a href="#" className="text-black text-lg">Journal</a>
          <a href="#" className="text-black text-lg">Contact</a>
          <a href="#" className="text-black text-lg flex items-center gap-2"><FaUserCircle /> Log In</a>
        </div>
      )}

      {isSearchVisible && (
        <div className="absolute bg-amber-200 w-full left-0 px-4 sm:px-6 md:px-25 py-6 md:py-7 top-0 z-40">
          <div className="search flex flex-col sm:flex-row gap-2 sm:gap-4 mb-6 sm:mb-10">
            <input type="text" placeholder="Search" className="border px-3 py-2 sm:px-5 sm:py-3 w-full" />
            <button className="cursor-pointer border px-3 py-2 sm:px-5 sm:py-3 mt-2 sm:mt-0" onClick={() => setIsSearchVisible(false)}>
              Close
            </button>
          </div>
        </div>
      )}

    </header>
  );
};

export default Header;
