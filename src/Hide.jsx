import React, { useState } from "react";
import { MdOutlineArrowDropDownCircle } from "react-icons/md";

const Hide = ({ id, question, answer }) => {
  const [show, setShow] = useState(false);

  return (
    <>
      <div className="w-[80%] mx-auto mt-6 mb-2 shadow-lg p-5 border border-black">
        <div className="flex justify-between items-center">
          <h3 className="text-[1.3rem] mb-3 font-semibold">{question}</h3>
          <MdOutlineArrowDropDownCircle
            onClick={() => setShow(!show)}
            className={`text-3xl cursor-pointer font-bold transition-all duration-400 ${
              show ? "rotate-180" : "rotate-0"
            } `}
          />
        </div>

        <p
          className={`font-semibold text-[1.1rem] ${show ? "block" : "hidden"}`}
        >
          {answer}
        </p>
      </div>
    </>
  );
};

export default Hide;
