import React from "react";
import ScrollCard from "./ScrollCard";

const Scroller = () => {
  const scrollImages = [
    { source: "/scrollimg1.webp", title: "Illustration" },
    { source: "/scrollimg2.webp", title: "Product Design" },
    { source: "/scrollimg3.webp", title: "Web Design" },
      { source: '/scrollimg4.webp', title: 'Branding' },
      { source: '/scrollimg5.webp', title: 'Print' },
      { source: '/scrollimg6.webp', title: 'Typography' },
    //   { source: '/scrollimg7.webp', title: 'Animation' },
    //   { source: '/scrollimg8.webp', title: 'Design Concept' } // New, generic title
  ];
  return (
    <div className="flex">
      <div className="flex w-full justify-between overflow-x-auto">
        {scrollImages.map((item, index) => {
          return <ScrollCard key={index} img={item} />;
        })}
      </div>
    </div>
  );
};

export default Scroller;
