import { MdOutlineMiscellaneousServices } from "react-icons/md";
import SearchBar from "./SearchBar";
import { TfiGallery } from "react-icons/tfi";
import { TbUsers } from "react-icons/tb";

const Herosec = () => {
  const populartags = [
    "Landing",
    "Dashboard",
    "e-commerce",
    "logo",
    "card",
    "icons",
  ];
  return (
    <div>
      <div className="flex justify-between w-[100%] px-5 md:px-10 lg:px-15 xl:px-20 xl:gap-15">
        {/* Left Information section */}
        <div className="flex flex-col justify-center w-[100%] xl:w-[50%] gap-3 md:gap-6  font-[monosans]">
          {/* Heading Section */}
          <div className="flex flex-col text-center md:text-left mt-5  mb-5  gap-3 ">
            <p className="text-[28px] md:text-[48px] leading-none lg:text-5xl font-semibold">
              Discover the <br className="hidden md:block" /> World's Top
              Designers
            </p>
            <p className="text-base xl:w-[70%]">
              Explore work from the most talented and accomplished designers
              ready to take on your next project.
            </p>
          </div>

          {/* Feature section */}
          <div className="flex w-[100%] gap-2 text-sm  flex-nowrap">
            <button className="flex w-1/3 sm:w-fit gap-2 items-center bg-[#3a3546] text-white px-5 py-2 cursor-pointer rounded-full">
              <TfiGallery /> Shots
            </button>
            <button className="flex w-1/3 sm:w-fit gap-2 items-center text-[#06072e] hover:bg-[#3a3546] hover:text-white  px-5 py-2 cursor-pointer rounded-full">
              <TbUsers /> Designers
            </button>
            <button className="flex w-1/3 sm:w-fit gap-2 items-center text-[#06072e] hover:bg-[#3a3546] hover:text-white px-5 py-2 cursor-pointer rounded-full">
              <MdOutlineMiscellaneousServices /> Services
            </button>
          </div>

          {/* Search Bar */}
          <div>
            <SearchBar />
          </div>

          {/* Popular section */}
          <div className=" text-nowrap flex gap-2 items-center text-sm">
            <p className="font-bold">Popular :</p>
            <div className="flex gap-2 text-xs w-full overflow-x-auto">
              {populartags.map((item, index) => {
                return (
                  <button
                    key={index}
                    className="border cursor-pointer border-gray-300 hover:bg-[#999]/10  px-5 py-2 rounded-full"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="w-[50%] h-[60vh] hidden xl:flex  px-5">
          <video
            src="/video3.mp4"
            className="w-full object-cover  h-full rounded-3xl"
            muted
            autoPlay
            loop
          ></video>
        </div>
      </div>
    </div>
  );
};

export default Herosec;
