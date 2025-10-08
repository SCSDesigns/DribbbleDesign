import Card from "./Card";
import { FaArrowUp } from "react-icons/fa";

const Cards = () => {
  const cards = [
    {
      img: "/design1.webp",
      title: "Modern UI Concept",
      likes: 245,
      views: 3200,
      profile: "/design1.webp",
    },
    {
      img: "/design2.webp",
      title: "Minimal Portfolio Layout",
      likes: 198,
      views: 2870,
      profile: "/design2.webp",
    },
    {
      img: "/design3.webp",
      title: "Creative Dashboard Design",
      likes: 305,
      views: 4100,
      profile: "/design3.webp",
    },
    {
      img: "/design4.webp",
      title: "E-commerce Product Page",
      likes: 412,
      views: 5230,
      profile: "/design4.webp",
    },
    {
      img: "/design5.webp",
      title: "Mobile App Interface",
      likes: 178,
      views: 2590,
      profile: "/design5.webp",
    },
    {
      img: "/design6.webp",
      title: "Landing Page Concept",
      likes: 233,
      views: 3120,
      profile: "/design6.webp",
    },
    {
      img: "/design7.webp",
      title: "Dark Mode Dashboard",
      likes: 389,
      views: 4980,
      profile: "/design7.webp",
    },
    {
      img: "/design8.webp",
      title: "Clean Blog Template",
      likes: 152,
      views: 2340,
      profile: "/design8.webp",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap shrink-1 gap-5 lg:mt-15 py-10 w-[100%] justify-evenly  ">
        {cards.map((item, index) => {
          return <Card key={index} card={item} />;
        })}
      </div>
      <div>
        <div className="flex justify-center py-5">
          <p className="text-white bg-black px-5 py-2 rounded-full cursor-pointer">
            Sign up to continue
          </p>
        </div>
      </div>
    </>
  );
};

export default Cards;
