import React, { useContext } from "react";
import Sidebar from "../components/Sidebar";
import Home from "./Home";
import Cart from "../components/Cart";
import { ChefContext } from "../context/ChefContext";

const ChefKitchen = () => {
  const { close } = useContext(ChefContext);

  return (
    <div className="w-full h-dvh bg-[#252836] overflow-hidden">
      <div className="flex h-full relative">
        {/* ================= Sidebar ================= */}
        <div className="px-5 mb-5 md:mb-0 md:p-0 max-md:absolute max-md:bottom-0 z-20 md:flex w-full md:w-[85px] flex-col items-end shrink-0">
          <Sidebar />
        </div>

        {/* ================= Home ================= */}
        <div
          className={`
            transition-[width] duration-300 ease-in-out
            max-md:w-full
            ${close ? "md:w-[calc(100vw-465px)]" : "md:w-[calc(100vw-85px)]"}
          `}
        >
          <Home />
        </div>

        {/* ================= Cart ================= */}
        <div
          className={`
            transition-all duration-300 ease-in-out
            overflow-hidden shrink-0

            /* Desktop & Tablet (md+) */
            md:relative
            ${close ? "md:w-[380px]" : "md:w-0"}

            /* Mobile (below md) */
            max-md:fixed max-md:bottom-0 max-md:left-0
            max-md:w-full max-md:h-dvh
            max-md:z-50
            ${close ? "max-md:translate-y-0" : "max-md:translate-y-full"}
          `}
        >
          <div
            className={`
              h-full bg-[#1F1D2B]
              transition-opacity duration-300
              ${
                close
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }
            `}
          >
            <Cart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChefKitchen;
