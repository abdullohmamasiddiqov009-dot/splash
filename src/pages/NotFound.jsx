import React, { use } from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen bg-[#0b1d3a] flex flex-col items-center justify-center text-white px-4 m-0 p-0 overflow-hidden select-none">
      <div className="flex flex-col items-center max-w-2xl w-full text-center space-y-8 animate-fade-in">
        <div className="relative w-full flex justify-center items-center select-none pointer-events-none">
          <div className="absolute -top-16 z-10 animate-bounce-slow">
            <svg
              width="60"
              height="100"
              viewBox="0 0 60 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            ></svg>
          </div>

          <h1 className="text-[12rem] md:text-[16rem] font-black tracking-widest flex items-center justify-center leading-none text-[#40c4ff]">
            4
            <span className="inline-block w-36 h-36 md:w-48 md:h-48 rounded-full bg-[#e1f5fe] shadow-[0_0_40px_rgba(225,245,254,0.6)] mx-2 relative overflow-hidden border-4 border-[#40c4ff]">
              <span className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#b0bec5] opacity-40"></span>
              <span className="absolute bottom-8 right-10 w-6 h-6 rounded-full bg-[#b0bec5] opacity-40"></span>
              <span className="absolute top-16 right-6 w-4 h-4 rounded-full bg-[#b0bec5] opacity-40"></span>
            </span>
            4
          </h1>
        </div>

        {/* Matn Qismi */}
        <div className="space-y-3">
          <p className="text-xl md:text-2xl font-light text-slate-300">
            The page you landed is{" "}
            <span className="font-bold text-white">moon</span> not a{" "}
            <span className="font-bold text-white">earth</span>
          </p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-8 py-3 bg-[#40c4ff] text-[#0b1d3a] font-bold text-lg rounded-full shadow-lg hover:bg-[#80d8ff] transition-all duration-300 transform hover:scale-105 active:scale-95 tracking-wide uppercase"
        >
          Go Back To Earth
        </button>
      </div>

      {/* Orqa fondagi mayda yulduzlar (Dekoratsiya) */}
      <div className="absolute top-12 left-1/4 w-1 h-1 bg-white rounded-full opacity-60"></div>
      <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-white rounded-full opacity-40"></div>
      <div className="absolute bottom-1/4 left-10 w-2 h-2 bg-white rounded-full opacity-30"></div>
      <div className="absolute bottom-20 right-20 w-1 h-1 bg-white rounded-full opacity-75"></div>
    </div>
  );
};

export default NotFound;
