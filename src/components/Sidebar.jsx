import React, { useState } from "react";
import Restaurants from "../assets/restaurants.svg?react";
import Home from "../assets/home.svg?react";
import Heart from "../assets/heart.svg?react";
import Message from "../assets/message.svg?react";
import Notification from "../assets/notification.svg?react";
import OpenIcon from "../assets/open.svg?react";
import Discount from "../assets/discount.svg?react";

const sideBarTabs = [
  { id: 1, icon: <Home /> },
  { id: 2, icon: <Discount /> },
  { id: 3, icon: <Heart /> },
  { id: 4, icon: <Message /> },
  { id: 5, icon: <Notification /> },
];

const Sidebar = () => {
  const [bgColor, setBgColor] = useState();

  const changeBgColor = (id) => {
    setBgColor(id);
  };

  return (
    <div className="w-full backdrop-blur-md rounded-md md:rounded bg-white/20 md:bg-black h-fit md:h-dvh flex flex-row md:flex-col justify-between max-md:py-2 md:pl-2">
      <div className="flex flex-row w-full justify-center md:flex-col gap-5">
        <div className="hidden md:flex">
          <div className="group w-full relative h-fit p-2.5 flex flex-col justify-center cursor-pointer">
            <div className="relative group w-fit h-fit p-2.5 rounded-xl hover:bg-[#F99147]/50 duration-500">
              <Restaurants className="w-5 h-5 text-[#F991470] group-hover:text-white" />
            </div>
          </div>
        </div>

        <div className="relative flex flex-row w-full justify-around md:flex-col">
          {sideBarTabs.map((tab, index) => (
            <div
              key={index}
              onClick={() => changeBgColor(tab.id)}
              className={`w-fit md:w-full rounded-[7px] relative h-fit p-1 md:p-2.5 group ${
                index === 0
                  ? "md:rounded-tr-0 md:rounded-tl-[7px] md:rounded-br-0 md:rounded-bl-[7px]"
                  : "md:rounded-l-[7px]"
              } ${
                bgColor === tab.id ? "md:bg-[#252836]" : null
              } items-center justify-center cursor-pointer`}
            >
              <div
                className={`hidden md:block absolute w-5 h-5 duration-1000 ${
                  bgColor === tab.id
                    ? "bg-[radial-gradient(circle_at_top_left,transparent_0%,transparent_70%,#252836_22%)]"
                    : null
                } bottom-[100%] right-0`}
              ></div>

              <div
                className={`group w-fit h-fit p-2 md:p-2.5 rounded-full md:rounded-xl ${
                  bgColor === tab.id
                    ? "bg-[#252836] md:bg-[#F99147] shadow-[0px_0px_15px_0px] shadow-[#f99147be] text-white"
                    : "hover:bg-[#EB966A]/50"
                } duration-500`}
              >
                <span
                  className={`md:w-5 md:h-5 w-4 h-4 flex items-center justify-center group-hover:text-white ${
                    bgColor === tab.id ? "text-white" : "text-[#F99147]"
                  }`}
                >
                  {tab.icon}
                </span>
              </div>

              <div
                className={`hidden md:block absolute w-5 h-5 duration-1000 ${
                  bgColor === tab.id
                    ? "bg-[radial-gradient(circle_at_bottom_left,transparent_0%,transparent_70%,#252836_22%)]"
                    : null
                } top-[100%] right-0`}
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:flex">
        <div className="group w-full rounded-tl-[7px] rounded-b-0 hover:bg-[#252836] relative h-fit p-2.5 flex flex-col items-center justify-center cursor-pointer">
          <div className="absolute w-5 h-5 group-hover:bg-[radial-gradient(circle_at_top_left,transparent_0%,transparent_70%,#252836_22%)] bottom-[100%] right-0"></div>

          <div className="relative group w-fit h-fit p-2.5 rounded-xl hover:bg-[#F99147] duration-500">
            <OpenIcon className="w-5 h-5 text-[#F99147] group-hover:text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
