import React, { useContext, useEffect, useRef, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { FaAngleDown, FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { ChefContext } from "../context/ChefContext";

const Header = () => {
  const { setClose } = useContext(ChefContext);
  const {
    cartCount,
    setInputValue,
    setCategory,
    category,
    close,
    setOrderType,
    orderType,
  } = useContext(ChefContext);
  const [showList, setShowList] = useState(false);
  const navLinks = [
    {
      id: 1,
      linkname: "Today Special",
    },
    {
      id: 2,
      linkname: "Our Specials",
    },
    {
      id: 3,
      linkname: "South Indian Special",
    },
  ];

  const dropdownList = [
    {
      id: 1,
      linkname: "dine in",
    },
    {
      id: 2,
      linkname: "delivery",
    },
    {
      id: 3,
      linkname: "take away",
    },
  ];
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="  py-2.5 ">
      <div
        className={` ${
          close
            ? "flex flex-col items-start gap-2"
            : "sm:gap-0 sm:flex  sm:items-center sm:justify-between"
        }  `}
      >
        <div className="mb-2 sm:mb-0 flex  items-center gap-5">
          <div className=" flex w-full sm:flex-col  items-center justify-between cursor-pointer">
            <p className="font-semibold text-[20px] sm:text-[28px] text-white font-barlow">
              Chef Kitchen
            </p>
            <p className="font-normal text-[11px] sm:text-[16px] text-[#E0E6E9] font-barlow">
              Tuesday, 2 March 2024
            </p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex gap-2 h-fit  p-2 rounded-md bg-[#2D303E] border w-full sm:w-[220px] border-[#393C49] ">
            <IoSearch className="text-[20px] text-white" />
            <input
              type="search"
              placeholder="Search for food, coffe, etc..."
              onChange={(e) => setInputValue(e.target.value)}
              className="outline-0 font-normal text-[10px] sm:text-[14px] text-[#ABBBC2] font-barlow w-full"
            />
          </div>

          <div className="w-fit h-fit relative" onClick={() => setClose(true)}>
            <FaCartShopping className="text-[20px] text-[#ABBBC2] cursor-pointer" />
            <span className="w-4 h-4  rounded-[100%] absolute -top-2.5 -right-2.5 bg-[#F99147] flex items-center justify-center font-medium text-[12px] text-white font-barlow">
              {cartCount}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3.5 border-b border-[#ABBBC2] pb-2">
        <nav>
          <ul className="flex  gap-5">
            {navLinks.map((link) => (
              <li
                className={`relative after:content-[''] after:absolute after:left-[50%] after:transform after:translate-x-[-50%] after:-bottom-2.5  ${
                  category.toLowerCase() === link.linkname.toLowerCase()
                    ? "after:w-full"
                    : "after:w-0 hover:after:w-full"
                } hover:after:w-full hover:after:duration-700 after:h-[3px] after:bg-[#F99147]`}
                key={link.id}
              >
                <Link
                  onClick={() => {
                    setCategory(link.linkname);
                    window.scrollTo({
                      top: 100,
                      behavior: "smooth",
                    });
                  }}
                  className={`font-semibold max-sm:text-[10px] text-[14px]  ${
                    category.toLowerCase() === link.linkname.toLowerCase()
                      ? "text-[#F99147]"
                      : "text-[#ABBBC2] hover:text-[#F99147]"
                  }  font-barlow duration-700 capitalize`}
                >
                  {link.linkname}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-2 flex justify-between items-center">
        <div>
          <p className="font-semibold text-[16px] sm:text-[20px] text-white font-barlow">
            Choose Dishes
          </p>
        </div>
        <div
          ref={dropdownRef}
          onClick={() => setShowList(!showList)}
          className="flex relative items-center justify-center gap-2.5 cursor-pointer  border border-[#393C49] rounded-lg h-8 sm:h-12 w-[90px] sm:w-[100px]"
        >
          <FaAngleDown
            className={`text-[15px] sm:text-[20px] text-white  duration-400 ${
              showList ? "rotate-z-180" : null
            } `}
          />
          <p className="select-none font-medium max-sm:text-[10px] text-[14px] text-white font-barlow">
            {orderType ? orderType : "Dine In"}
          </p>

          {showList ? (
            <div className="absolute z-10 top-full right-0 bg-[#252836]  border border-[#393C49] rounded-lg  w-[150px]">
              <ul className="flex flex-col ">
                {dropdownList.map((item, index) => (
                  <li
                    className="p-2.5 select-none hover:bg-[#F99147] duration-300"
                    key={index}
                  >
                    <Link
                      className="max-sm:text-[10px] text-[14px] text-white"
                      onClick={() => setOrderType(item.linkname)}
                    >
                      {item.linkname}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Header;
