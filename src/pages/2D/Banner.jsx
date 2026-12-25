import React from "react";

function Banner({ isMobile }) {
  return (
    <div className="mx-3 md:mx-10 flex flex-col items-center gap-5 p-6 md:flex-row md:justify-between md:p-12 select-none fredoka border-2 border-gray-600 bg-[#5BE6A6] rounded-4xl">
      <div className="flex w-full flex-col items-center gap-4 text-center md:w-auto md:flex-row md:text-left">
        <div className={isMobile ? "flex h-28 w-full items-center justify-center scale-50" : "relative px-5 mr-16 scale-70"}>
          <div className="loader">
            <div className="loader-cube">
              {Array.from({ length: 6 }, (_, i) => (
                <div className="face" key={i}></div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full text-black">
          <h6 className="capitalize font-bold">Your browser can do so much more!</h6>
          <h2 className="text-[clamp(1.75rem,8vw,3rem)] leading-tight font-black">
            Check Out The <b className="text-purple-600 font-black">3D Mode</b> of this Portfolio
          </h2>
        </div>
      </div>
      <span className="w-full md:w-auto md:mr-15 shadow-[5px_5px_0_#fff] bg-[#141414] text-white border-4 border-black rounded-lg font-bold px-6 py-3 text-center">
        Soon...
      </span>
    </div>
  );
}

export default Banner;