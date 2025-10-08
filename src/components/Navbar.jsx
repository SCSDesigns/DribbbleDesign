import React from "react";
import LogoSvg from "../data/LogoSvg";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { RiMenu5Line } from "react-icons/ri";

const Navbar = () => {
  const navlinks = ["Explore", "Find Talent", "Get Hired", "Blog"];
  return (
    <div className="flex justify-between p-[10px] md:px-[20px] md:py-[20px] lg:px-[30px] lg:py-[20px]">
      {/* Logos and links */}
      <div className="flex items-center lg:gap-5">
        {/* Menu  */}
        <div className="block lg:hidden">
          <RiMenu5Line />
        </div>
        {/* logo */}
        <div className="">
          <LogoSvg />
        </div>
        {/* links */}
        <div className="gap-3 font-semibold text-md hidden lg:flex">
          {navlinks.map((link, index) => {
            return (
              <button className="flex items-center cursor-pointer" key={index}>
                {link}
                <MdOutlineKeyboardArrowDown />
              </button>
            );
          })}
        </div>
      </div>

      {/* signup button */}
      <div className="flex gap-3 ">
        <button className="px-8 py-3 cursor-pointer font-bold  rounded-full hover:bg-[#f5f3f0] lg:flex hidden ">
          Sign up
        </button>
        <button className="px-4 py-2 text-base lg:text-lg md:px-5 md:py-2 lg:px-8 lg:py-3 cursor-pointer text-white bg-black rounded-full hover:bg-[#333]">
          Log in
        </button>
      </div>
    </div>
  );
};

export default Navbar;
