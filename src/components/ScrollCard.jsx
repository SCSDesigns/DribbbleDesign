import React from "react";

const ScrollCard = ({ img }) => {
  const { source,title } = img;
  return (
    <div className="relative ">
      <div className="relative h-[20vh] w-full mt-10">
        <div className="box w-[150px] absolute z-9 rounded-2xl overflow-hidden h-[150px]">
          <img src={source} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="box w-[150px] absolute transform -translate-y-1 translate-x-1 not-first: rounded-2xl overflow-hidden z-3 h-[150px] bg-[#e6fbfe]"></div>
        <div className="box w-[150px] absolute transform -translate-y-2 translate-x-2 rounded-2xl overflow-hidden h-[150px] z-2 bg-[#e6fdc9]"></div>
        <div className="box w-[150px] absolute transform -translate-y-3 translate-x-3 rounded-2xl overflow-hidden h-[150px] z-0 bg-[#f6d9fb]"></div>
      </div>
      <p className="">{title}</p>
    </div>
  );
};

export default ScrollCard;
