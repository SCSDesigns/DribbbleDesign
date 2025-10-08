import React from "react";

import Navbar from "../components/Navbar";
import Topbutton from "../components/Topbutton";
import Herosec from "../components/Herosec";
import Notification from "../components/Notification";
import FilterBar from "../components/FilterBar";
import Cards from "../components/Cards";
import Footer from "../components/Footer";
import Scroller from "../components/Scroller";

const HomePage = () => {
  return (
    <div className="bg-white h-[500%] w-[100%] ">
      <Navbar />

      <div className="px-5 md:px-10 lg:px-15 xl:px-20">
        <Herosec />
        <Notification />
        <FilterBar/>
        <Cards/>
        <Scroller/>
        <Footer/>
      </div>

      <Topbutton />
    </div>
  );
};

export default HomePage;
