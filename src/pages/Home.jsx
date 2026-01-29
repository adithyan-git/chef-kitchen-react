import React from "react";
import Header from "../components/Header";
import Dishes from "../components/Dishes";

const Home = () => {
  return (
    <div className="bg-[#252836]  w-full  h-full overflow-y-scroll relative no-scrollbar">
      <style>{`
                @keyframes rotate {
                    100% {
                        transform: rotate(1turn);
                    }
                }

                .rainbow::before {
                    content: '';
                    position: absolute;
                    z-index: -2;
                    left: -50%;
                    top: -50%;
                    width: 200%;
                    height: 200%;
                    background-position: 100% 50%;
                    background-repeat: no-repeat;
                    background-size: 30% 100%;
                    filter: blur(6px);
                    background-image: linear-gradient(#F99147,#F99147);
                    animation: rotate 4s linear infinite;
                }
            `}</style>
      <div className="px-5 h-fit mb-5 sm:mb-20 sticky top-0 w-full   z-20 bg-[#252836]">
        <Header />
      </div>
      <div className=" px-5  w-full  h-full">
        <Dishes />
      </div>
    </div>
  );
};

export default Home;
