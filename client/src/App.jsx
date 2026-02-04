import React from "react";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="text-primary ">
        This is my app
        <input className="input" />
      </div>
    </>
  );
};

export default App;
