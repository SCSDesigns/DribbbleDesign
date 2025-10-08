import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoEye } from "react-icons/io5";
import { CiSaveDown1 } from "react-icons/ci";

const Card = ({ card }) => {
  const { img, title, likes, views, profile } = card;
  return (
    <div className="w-[100%] md:w-[46%] lg:w-[30%] xl:w-[23%] m-1  h-[300px]">
      <div className="w-full h-[250px] rounded-2xl relative card overflow-hidden">
        <img src={img} className="w-full h-full object-cover" alt="" />
        <div className="w-full flex items-center justify-between px-10 text-white h-[60px] bg-red-500 btmbg ">
          <p>{title}</p>
          <div className="flex gap-2 text-xl">
            <span className="bg-white cursor-pointer p-1 rounded-full text-black">
              <CiSaveDown1 />
            </span>
            <span className="bg-white cursor-pointer p-1 rounded-full text-black">
              <FaRegHeart />
            </span>
          </div>
        </div>
      </div>
      <div className="py-2 px-1 h-[50px] flex justify-between items-center">
        <div>
          <img src={profile} className="rounded-full w-[20px]" alt="" />
        </div>
        <div className="w-1/2 text-nowrap overflow-scroll">{title}</div>
        <div className="flex gap-2 text-[#9e9ea7]">
          <span className="flex  items-center gap-1">
            <FaHeart />
            {likes}
          </span>
          <span className="flex  items-center gap-1">
            <IoEye />
            {views}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
