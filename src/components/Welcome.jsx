import React from "react";
import welcomeimg from "../assets/welcomeimg.png";
import welcomelogo from "../assets/welcomelogo.webp";

import { Link } from "react-router-dom";
const Welcome = () => {
  return (
    <div className="px-5 h-dvh w-full bg-black">
      <style>
        {`
@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.rainbow {
  position: absolute;
}

.rainbow::before {
  content: "";
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: linear-gradient(
    #ffffff,
    transparent

  );
  animation: rotate 3s linear infinite;
  
  z-index: -1;
}
`}
      </style>

      <div
        className=" relative  w-full bg-cover bg-no-repeat bg-center h-full px-5 "
        style={{
          backgroundImage: `url(${welcomeimg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative h-full w-full flex flex-col justify-center items-center z-50">
          <div className="max-w-[402px] items-center w-full h-fit flex flex-col  ">
            <div className="max-w-[328px] relative w-full h-fit bg-[#0000008a]  rounded-xl p-5 shadow-[-6px_6px_5px_0px] shadow-[#FFFFFF40]">
              <img
                src={welcomeimg}
                alt="img"
                className="w-full h-[200px] sm:h-[300px] object-contain"
              />
              <div className="rainbow  w-fit h-fit left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] absolute rounded-full  ">
                <div className=" select-none   flex flex-col justify-center items-center w-[100px] h-[100px]   sm:w-[142.31155395507812px] sm:h-[142.31155395507812px]   backdrop-blur-3xl rounded-full">
                  <img
                    src={welcomelogo}
                    alt="img"
                    className="w-[110px] h-[110px] object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="w-fit h-fit">
              <h6 className="font-normal mt-5 mb-2 text-xl sm:text-3xl bg-[linear-gradient(to_bottom,#EFEFF1,#EFEFF18C)] bg-clip-text text-transparent">
                Welcome to Chef Kitchen
              </h6>
              <p className="max-w-[370px] w-full  text-[11px] sm:text-[16px] text-[#FFFFFF99] font-montserrat">
                Check out the awesome food experience! It's super fresh, quick,
                and oh-so tasty!
              </p>
            </div>
            <Link
              to="/home"
              className="hover:border hover:border-[#F99147] after:content-[''] overflow-hidden relative after:absolute after:left-[50%] after:translate-x-[-50%]  after:top-0 after:w-0 after:h-full after:duration-1000 hover:text-[#F99147] after:z-[-1] z-10 hover:after:bg-black hover:after:w-full  mt-10 max-w-[370px] w-full h-[35px] sm:h-[54px] rounded-[7.27px] flex justify-center items-center text-[11px] sm:text-[16px] text-[#FEFEFE] font-montserrat bg-[#F99147]"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
