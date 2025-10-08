import { RiMenuSearchLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";

const FilterBar = () => {
  const filteroptions = [
    "Discover",
    "Animation",
    "Branding",
    "Illustration",
    "Mobile",
    "Print",
    "Product Design",
    "Typography",
    "Web Design",
  ];
  return (
    <div>
      <div className="flex justify-between mt-10 items-center">
        {/* popular */}
        <div>
          <button className="border flex items-center gap-2 px-3 py-2 border-zinc-100 rounded-md cursor-pointer">
            <span>Popular</span>
            <span>
              <IoIosArrowDown />
            </span>
          </button>
        </div>
        {/* category */}
        <div className="category hidden md:flex overflow-auto text-nowrap gap-2">
          {filteroptions.map((item, index) => {
            return (
              <button
                className="rounded-full cursor-pointer active px-3 hover:bg-zinc-100  py-1"
                key={index}
              >
                {item}
              </button>
            );
          })}
        </div>
        {/* Filter */}
        <div>
          <button className="rounded-full flex items-center gap-2 px-5 py-2 border  border-gray-100 cursor-pointer">
            <RiMenuSearchLine />
            <span>Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
