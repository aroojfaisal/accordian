import React from "react";
import Hide from "./Hide";
import { data } from "./data";
import { MdOutlineArrowDropDownCircle } from "react-icons/md";
const Accordian = () => {
  return (
    <>
      <div className="w-1/2 mx-auto shadow-lg p-4 mt-6 bg-gradient-to-l from-cyan-500 to-green-200">
        <h1 className=" font-bold text-center text-4xl ">ACCORDIAN</h1>
        {data.map((items, index) => (
          <Hide {...items} key={index} />
        ))}
      </div>
    </>
  );
};

export default Accordian;
