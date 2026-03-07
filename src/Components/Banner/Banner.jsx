import React from "react";
import vec1 from "../../assets/vec-1.png";

const Banner = () => {
  return (
    <div className="m-10 grid md:grid-cols-2 gap-6">
      {/* Card 1 */}
      <div className="relative rounded-xl p-10 text-white bg-gradient-to-r from-[#5A2DD8] to-[#8B5CF6] overflow-hidden">

        <img
          src={vec1}
          alt="vector"
          className="absolute top-0 left-0 w-64 "
        />
        <img
          src={vec1}
          alt="vector"
          className="absolute top-0 right-0 w-64  scale-x-[-1]"
        />

        <h3 className="text-xl text-center">In-Progress</h3>
        <h1 className="text-6xl font-bold text-center mt-5">0</h1>
      </div>

      {/* Card 2 */}
      <div className="relative rounded-xl p-10 text-white bg-gradient-to-r from-green-500 to-teal-600 overflow-hidden">
        <img
          src={vec1}
          alt="vector"
          className="absolute top-0 left-0 w-64 "
        />
        <img
          src={vec1}
          alt="vector"
          className="absolute top-0 right-0 w-64  scale-x-[-1]"
        />

        <h3 className="text-xl text-center">Resolved</h3>
        <h1 className="text-6xl font-bold text-center mt-5">0</h1>
      </div>

    </div>
  );
};

export default Banner;