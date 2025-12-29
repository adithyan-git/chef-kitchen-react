import React, { useContext, useEffect } from "react";
import { ChefContext } from "../context/ChefContext";
import { toast } from "react-toastify";
const Dishes = () => {
  const {
    cartItems,
    setCartItems,
    allDishes,
    close,
    setCartCount,
    inputValue,
    category,
    categoryItems,
    setCategoryItems,
    orderType,
  } = useContext(ChefContext);

  // const selectedCategoyItems = allDishes.filter(
  //   (dish) => dish.category.toLowerCase() === category.toLowerCase()
  // );

  // const selectedOrderType = selectedCategoyItems.filter(
  //   (item) =>
  //     item.orderType.toLowerCase().toString() ===
  //     orderType.toString().toLowerCase()
  // );

  // useEffect(() => {
  //   setCategoryItems(selectedOrderType);
  // }, [orderType]);

  // useEffect(() => {
  //   setCategoryItems(selectedCategoyItems);
  // }, [category]);

  useEffect(() => {
    const selectedCategoyItems = allDishes.filter(
      (dish) => dish.category.toLowerCase() === category.toLowerCase()
    );

    const selectedOrderType = selectedCategoyItems.filter(
      (item) => item.orderType.toLowerCase() === orderType.toLowerCase()
    );

    setCategoryItems(selectedOrderType);
  }, [allDishes, category, orderType]);

  const searchItems = categoryItems.filter((dish) =>
    dish.recipeName.toLowerCase().includes(inputValue.toLowerCase())
  );

  const addToCart = (dish, size) => {
    var dummyArray = [];
    var temp = { ...dish, selectedSize: size };

    const sameItem = allDishes.find((item) => item.id === dish.id);
    const sameSize = sameItem.foodPortions.find(
      (portion) => portion.size === size
    );

    if (sameSize.cartStatus) {
      toast.error("dish already existed");
    } else {
      const index = sameItem.foodPortions.findIndex(
        (portion) => portion.size === size
      );
      sameItem.foodPortions[index].cartStatus = true;
      dummyArray.push(...cartItems, temp);
      toast.success("dish added");
      setCartItems(dummyArray);
      setCartCount(dummyArray.length);
    }
  };

  return (
    <div className="pb-25">
      <div
        className={`grid gap-2 sm:gap-7
   
    ${
      close
        ? " sm:grid-col-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4"
        : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    }
  `}
      >
        {searchItems
          ? searchItems.map((dish, index) => (
              <div
                className="hover:shadow-[0px_0px_5px_0px] shadow-[#F99147] hover:-translate-y-2.5 duration-700   bg-[#1F1D2B] cursor-pointer sm:mb-9 relative h-[270px] px-5 rounded-2xl flex flex-col gap-2.5  sm:gap-0 items-center py-5"
                key={index}
              >
                <div className="sm:absolute sm:top-[-15%] sm:left-[50%] sm:translate-x-[-50%] w-[95px] h-[95px] sm:w-[120px] sm:h-[120px] ">
                  <img
                    src={dish.img}
                    alt="img"
                    className=" h-full w-full  object-cover rounded-full"
                  />
                </div>
                <div className="sm:mt-[100px] flex flex-col items-center gap-2">
                  <div className="flex gap-2">
                    {dish.foodPortions.map((portion, index) => (
                      <div
                        key={index}
                        onClick={() => addToCart(dish, portion.size)}
                        className={`w-5 sm:w-[26px] flex select-none items-center
                          ${portion.cartStatus ? "bg-green-600" : ""}
                              ${
                                portion.cartStatus ? "" : "hover:bg-[#FF8D28]"
                              } duration-500 justify-center h-5 sm:h-[22px] rounded-sm border border-gray-600`}
                      >
                        <span className="text-white text-[11px] sm:text-[16px] font-barlow font-normal uppercase">
                          {portion.size}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-barlow font-medium text-[10px] sm:text-[14px] text-white  text-center ">
                    {dish.recipeName}
                  </p>
                  <p className=" font-barlow font-normal text-[10px] sm:text-[14px] text-[#34C759]  text-center flex gap-2.5 justify-center">
                    <span className="font-barlow font-normal  text-[#FF3B30AD] line-through">
                      {dish.price} AED
                    </span>
                    {dish.price} AED
                  </p>
                  <p className="font-barlow font-normal text-[10px] sm:text-[14px] text-[#ABBBC2] text-center justify-center flex gap-1 sm:gap-2.5">
                    <span>{dish.availableQuantity}</span>
                    Bowls available
                  </p>
                </div>
              </div>
            ))
          : categoryItems.map((dish, index) => (
              <div
                className="hover:shadow-[0px_0px_5px_0px] shadow-[#F99147] hover:-translate-y-2.5 duration-700   bg-[#1F1D2B] cursor-pointer sm:mb-9 relative h-[200px] sm:h-[270px] px-5 rounded-2xl flex flex-col gap-2.5  sm:gap-0 items-center py-5"
                key={index}
              >
                <div className="sm:absolute sm:top-[-15%] sm:left-[50%] sm:translate-x-[-50%] w-[95px] h-[95px] sm:w-[120px] sm:h-[120px] ">
                  <img
                    src={dish.img}
                    alt="img"
                    className=" h-full w-full  object-cover rounded-full"
                  />
                </div>
                <div className="sm:mt-[100px] flex flex-col items-center gap-2">
                  <div className="flex gap-2">
                    {dish.foodPortions.map((portion, index) => (
                      <div
                        key={index}
                        onClick={() => addToCart(dish, portion.size)}
                        className={`w-5 sm:w-[26px] flex select-none items-center
                          ${portion.cartStatus ? "bg-green-600" : ""}
                              ${
                                portion.cartStatus ? "" : "hover:bg-[#FF8D28]"
                              } duration-500 justify-center h-5 sm:h-[22px] rounded-sm border border-gray-600`}
                      >
                        <span className="text-white text-[11px] sm:text-[16px] font-barlow font-normal uppercase">
                          {portion.size}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-barlow font-medium text-[10px] sm:text-[14px] text-white  text-center ">
                    {dish.recipeName}
                  </p>
                  <p className=" font-barlow font-normal text-[10px] sm:text-[14px] text-[#34C759]  text-center flex gap-2.5 justify-center">
                    <span className="font-barlow font-normal  text-[#FF3B30AD] line-through">
                      {dish.price} AED
                    </span>
                    {dish.price} AED
                  </p>
                  <p className="font-barlow font-normal text-[10px] sm:text-[14px] text-[#ABBBC2] text-center justify-center flex gap-1 sm:gap-2.5">
                    <span>{dish.availableQuantity}</span>
                    Bowls available
                  </p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Dishes;
