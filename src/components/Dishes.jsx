import React, { useContext, useEffect, useState } from "react";
import { ChefContext } from "../context/ChefContext";
import { toast } from "react-toastify";
const Dishes = () => {
  const [price, setPrice] = useState();
  const [id, setId] = useState();
  const [changeColor, setChangeColor] = useState(false);
  const {
    cartItems,
    setCartItems,
    allDishes,
    setAllDishes,
    close,
    setCartCount,
    inputValue,
    category,
    categoryItems,
    setCategoryItems,
    orderType,
    addDish,
    setAddDish,
  } = useContext(ChefContext);

  useEffect(() => {
    const selectedCategoyItems = allDishes.filter(
      (dish) => dish.category.toLowerCase() === category.toLowerCase(),
    );

    const selectedOrderType = selectedCategoyItems.filter(
      (item) => item.orderType.toLowerCase() === orderType.toLowerCase(),
    );

    setCategoryItems(selectedOrderType);
  }, [allDishes, category, orderType]);

  const searchItems = categoryItems.filter((dish) =>
    dish.recipeName.toLowerCase().includes(inputValue.toLowerCase()),
  );

  const addToDish = (dish, index, size, priceValue, cartQuantity) => {
    setChangeColor(index);
    var temp = {
      ...dish,
      selectedSize: size,
      selectedSizeValue: priceValue,
      quantity: cartQuantity,
    };

    setId(dish.id);
    setPrice(priceValue);
    setAddDish(temp);

    // const sameItem = allDishes.find((item) => item.id === dish.id);

    // const index = sameItem.foodPortions.findIndex((item) => item.size === size);

    // sameItem.foodPortions[index].cartStatus = true;

    // const notSameItem = sameItem.foodPortions.filter(
    //   (item) => !(item.size === size),
    // );
    // notSameItem.forEach((element) => {
    //   element.cartStatus = false;
    // });
    // const notSameObject = allDishes.filter((item) => !(item.id === dish.id));
    // if (notSameObject) {
    //   notSameObject.map((object) =>
    //     object.foodPortions.forEach((portion) => (portion.cartStatus = false)),
    //   );
    // }
  };

  const addToCart = () => {
    const sameItem = cartItems.find(
      (item) =>
        item.id === addDish.id && item.selectedSize === addDish.selectedSize,
    );

    if (sameItem) {
      toast.error("item is already exist");
    } else {
      setCartItems((prev) => [...prev, addDish]);
      toast.success("item added");
      setAllDishes((prev) =>
        prev.map((item) =>
          item.id === addDish.id
            ? {
                ...item,
                foodPortions: item.foodPortions.map((portion) =>
                  portion.size === addDish.selectedSize
                    ? {
                        ...portion,
                        cartStatus: (portion.cartStatus = true),
                      }
                    : portion,
                ),
              }
            : item,
        ),
      );
      setChangeColor(false);
    }
  };

  useEffect(() => {
    setCartCount(cartItems.length);
  }, [cartItems]);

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
                className="hover:shadow-[0px_0px_5px_0px] shadow-[#F99147] hover:-translate-y-2.5 duration-700   bg-[#1F1D2B] cursor-pointer sm:mb-9 relative h-[270px] sm:h-[300px] px-2 py-2 sm:px-5 sm:py-5 rounded-2xl flex flex-col gap-2.5  sm:gap-0 items-center "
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
                        onClick={() =>
                          addToDish(
                            dish,
                            index,
                            portion.size,
                            portion.priceValue,
                            portion.cartQuantity,
                          )
                        }
                        className={`w-5 sm:w-[26px] flex select-none items-center
                          ${portion.cartStatus || (changeColor === index && dish.id === id) ? "bg-green-600" : ""}
                              ${
                                portion.cartStatus ||
                                (changeColor === index && dish.id === id)
                                  ? ""
                                  : "hover:bg-[#FF8D28]"
                              } duration-500 justify-center h-5 sm:h-[22px] rounded-sm border border-gray-600`}
                      >
                        <span className="text-white text-[11px] sm:text-[16px] font-barlow font-normal uppercase">
                          {portion.size}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-barlow font-medium text-[10px] sm:text-[14px] text-white  text-center  line-clamp-1 ">
                    {dish.recipeName}
                  </p>
                  <p className=" font-barlow font-normal text-[10px] sm:text-[14px] text-[#34C759]  text-center flex gap-2.5 justify-center">
                    <span className="font-barlow font-normal  text-[#FF3B30AD] line-through">
                      {dish.id === id ? price : dish.price} AED
                    </span>
                    {dish.id === id ? price : dish.price} AED
                  </p>
                  <p className="font-barlow font-normal text-[10px] sm:text-[14px] text-[#ABBBC2] text-center justify-center flex gap-1 sm:gap-2.5">
                    <span>{dish.availableQuantity}</span>
                    Bowls available
                  </p>
                </div>
                <button
                  onClick={() => addToCart()}
                  className="mt-5 shrink-0 cursor-pointer hover:border hover:border-[#F99147] after:content-[''] overflow-hidden relative after:absolute after:left-[50%] after:translate-x-[-50%]  after:top-0 after:w-0 after:h-full after:duration-1000 hover:text-[#F99147] after:z-[-1] z-10 hover:after:bg-black hover:after:w-full   w-full h-7  rounded-[7.27px] flex justify-center items-center text-[11px] sm:text-[14px] text-[#FEFEFE] font-montserrat bg-[#F99147]"
                >
                  Add
                </button>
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
                        onClick={() =>
                          addToDish(
                            dish,
                            index,
                            portion.size,
                            portion.priceValue,
                            portion.cartQuantity,
                          )
                        }
                        className={`w-5 sm:w-[26px] flex select-none items-center
                          ${portion.cartStatus || (changeColor === index && dish.id === id) ? "bg-green-600" : ""}
                              ${
                                portion.cartStatus ||
                                (changeColor === index && dish.id === id)
                                  ? ""
                                  : "hover:bg-[#FF8D28]"
                              } duration-500 justify-center h-5 sm:h-[22px] rounded-sm border border-gray-600`}
                      >
                        <span className="text-white text-[11px] sm:text-[16px] font-barlow font-normal uppercase">
                          {portion.size}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-barlow font-medium text-[10px] sm:text-[14px] text-white  text-center  ">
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
                {/* <button
                  onClick={() => addToCart()}
                  className="mt-5 shrink-0 cursor-pointer hover:border hover:border-[#F99147] after:content-[''] overflow-hidden relative after:absolute after:left-[50%] after:translate-x-[-50%]  after:top-0 after:w-0 after:h-full after:duration-1000 hover:text-[#F99147] after:z-[-1] z-10 hover:after:bg-black hover:after:w-full   w-full h-7  rounded-[7.27px] flex justify-center items-center text-[11px] sm:text-[14px] text-[#FEFEFE] font-montserrat bg-[#F99147]"
                >
                  Add
                </button> */}
              </div>
            ))}
      </div>
    </div>
  );
};

export default Dishes;
