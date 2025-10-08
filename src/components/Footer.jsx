import React from "react";
import LogoSvg from "../data/LogoSvg";
import { FaFacebookF } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaPinterest } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";

const Footer = () => {
  const menuItems = [
    "For designers",
    "Hire talent",
    "Inspiration",
    "Advertising",
    "Blog",
    "About",
    "Careers",
    "Support",
  ];

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-7  justify-between py-5 items-center">
        <LogoSvg />

        <div className="flex leading-none flex-wrap xl:flex-nowrap gap-0.5 justify-center  lg:gap-3 text-[14px] lg:text-[17px]">
          {menuItems.map((item, index) => {
            return (
              <a key={index} className="font-semibold px-3 py-1 ">
                {item}
              </a>
            );
          })}
        </div>

        <div className="flex gap-2 text-2xl">
          <span>
            <IoLogoInstagram />
          </span>
          <span>
            <RiTwitterXFill />
          </span>
          <span>
            <FaFacebookF />
          </span>
          <span>
            <FaPinterest />
          </span>
        </div>
      </div>

      <div className="flex lg:justify-between items-center flex-col lg:flex-row flex-wrap justify-center lg:items-between  py-10 text-zinc-600">
        <div className="flex gap-2 text-nowrap">
          <p>&copy; 2025</p>
          <span>Dribbble</span>
          <div className="flex gap-1.5 md:gap-2">
            <a href="">Terms</a>
            <a href="">Privacy</a>
            <a href="">Cookies</a>
          </div>
        </div>
        <div className="flex gap-1 md:gap-2  flex-wrap justify-center">
          <a href="">Jobs</a>
          <a href="">Designers</a>
          <a href="">Freelancers</a>
          <a href="">Tags</a>
          <a href="">Places</a>
          <a href="">Resources</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
