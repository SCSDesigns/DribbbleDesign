import React from "react";
import StarSvg from "../data/StarSvg";

const Notification = () => {
  return (
    <div className="bg-[#f8f8fc] flex items-center px-3 py-3 rounded-2xl text-[#3a3546] mt-10 gap-5 text-center md:text-left md:gap-15 font-[monosans] flex-col sm:flex-row">
      <button className="flex gap-2.5 relative px-5 py-2 shadow shadow-[#956bcd] bg-white rounded-full">
        <span>
          <StarSvg />
        </span>
        <p className="font-semibold text-nowrap">Get Matched Now</p>
        <p className="bg-[#ea4c89] absolute top-1 -right-7 rounded-full px-2 py-0.5 text-[10px] text-white">NEW</p>
      </button>
      <p className="text-sm">
        Tell us whatyou need and instantly get matched with world-class talent
        ready to work on your project
      </p>
    </div>
  );
};

export default Notification;
