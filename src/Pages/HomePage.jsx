import React from "react";

import Navbar from "../components/Navbar";
import Topbutton from "../components/Topbutton";
import Herosec from "../components/Herosec";

const HomePage = () => {
  return (
    <div className="bg-white h-[500%] w-[100%]">
      <Navbar />

      <div>
        <Herosec/>
      </div>

      <Topbutton />
    </div>
  );
};

export default HomePage;
