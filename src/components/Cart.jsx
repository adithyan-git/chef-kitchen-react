import React, { useContext, useEffect, useState } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { ChefContext } from "../context/ChefContext";
import { LuMinus } from "react-icons/lu";
import { IoMdAdd } from "react-icons/io";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    setClose,
    cartItems,
    setCartItems,
    setCartCount,
    allDishes,
    setAllDishes,
  } = useContext(ChefContext);

  const [categoryValue, setCategoryValue] = useState("dine in");
  const sendValue = (value) => {
    setCategoryValue(value);
  };

  var values = cartItems.filter(
    (item) => item.orderType.toLowerCase() === categoryValue,
  );
  const [selectedValue, setSelectedValue] = useState(values);

  useEffect(() => {
    setSelectedValue(values);
  }, [cartItems, sendValue]);
  console.log("cart===", cartItems);

  console.log("cate====", categoryValue);

  console.log("values=====", selectedValue);

  const incrementQuantity = (id, indexValue, size) => {
    const findDish = allDishes.find((dish) => dish.id === id);
    const sameSizeItem = findDish.foodPortions.find(
      (portion) => portion.size === size,
    );
    const price = sameSizeItem.priceValue;

    setCartItems((prev) => {
      return prev.map((item) =>
        item.id === id
          ? {
              ...item,
              foodPortions: item.foodPortions.map((portion) =>
                portion.size === size
                  ? {
                      ...portion,
                      cartQuantity: portion.cartQuantity + 1,
                      priceValue: portion.priceValue + price,
                    }
                  : portion,
              ),
            }
          : item,
      );
    });

    // selectedValue[indexValue].foodPortions[index].cartQuantity =
    //   selectedValue[indexValue].foodPortions[index].cartQuantity + 1;

    // setSelectedValue(selectedValue);

    // console.log(findDish);
    // findDish.foodPortions[indexValue].cartQuantity =
    //   findDish.foodPortions[indexValue].cartQuantity + 1;
    // const index = findDish.foodPortions.findIndex((item) => item.size === size);
    // const actualPrice = findDish.price;
    // console.log(selectedValue[index]);

    // selectedValue[index].cartQuantity = selectedValue[index].cartQuantity + 1;
    // selectedValue[index].price = selectedValue[index].price + actualPrice;
    // setCartItems(selectedValue);
  };
  var itemid;
  function decrementQuantity(id, indexValue, size) {
    const findDish = allDishes.find((dish) => dish.id === id);
    itemid = id;
    const sameSizeItem = findDish.foodPortions.find(
      (portion) => portion.size === size,
    );
    var quantity;
    const price = sameSizeItem.priceValue;
    setCartItems((prev) => {
      return prev.map((item) =>
        item.id === id
          ? {
              ...item,
              foodPortions: item.foodPortions.map((portion) =>
                portion.size === size
                  ? {
                      ...portion,
                      cartQuantity: portion.cartQuantity - 1,
                      priceValue: portion.priceValue - price,
                    }
                  : portion,
              ),
            }
          : item,
      );
    });
  }

  const deleteItem = (id, indexValue, size) => {
    const sameItem = allDishes.find((item) => item.id === id);
    console.log("id===", id);
    console.log("...all===", allDishes);

    setCartItems((prev) => {
      return prev.filter(
        (item) => !(item.id === id && item.selectedSize === size),
      );
    });
    setCartCount(cartItems.length);

    setAllDishes((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              foodPortions: item.foodPortions.map((portion) =>
                portion.size === size
                  ? { ...portion, cartStatus: false }
                  : portion,
              ),
            }
          : item,
      ),
    );

    toast.success("item deleted");
  };

  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(5);

  function totalPrice() {
    var total = 0;
    for (let i = 0; i < selectedValue.length; i++) {
      selectedValue[i].foodPortions.map((portion) =>
        portion.size === selectedValue[i].selectedSize
          ? (total = portion.priceValue + total)
          : null,
      );
    }

    setPrice((discount / 100) * total);
  }

  useEffect(() => {
    totalPrice();
  }, [cartItems, deleteItem]);

  const cartSection = [
    {
      id: 1,
      title: "dine in",
    },
    {
      id: 2,
      title: "take away",
    },
    {
      id: 3,
      title: "delivery",
    },
  ];

  return (
    <div className={`sticky top-0 right-0 h-dvh w-full  bg-[#1F1D2B] z-20 `}>
      <div className=" flex flex-col h-full  p-6">
        <div className=" border-b pb-3 sm:pb-6 border-[#393C49] mb-6 ">
          <div className="flex justify-between items-center  ">
            <p className="font-barlow font-semibold text-[15px] sm:text-[20px] text-white">
              Orders #34562
            </p>
            <IoCloseSharp
              className="text-white  text-[20px] sm:text-2xl cursor-pointer"
              onClick={() => setClose(false)}
            />
          </div>
          <div className="flex gap-2 mt-6">
            {cartSection.map((section, index) => (
              <div
                key={index}
                onClick={() => sendValue(section.title)}
                className={`hover:bg-[#EA7C69] duration-500 select-none cursor-pointer hover:text-white font-barlow font-semibold text-[11px] sm:text-[14px] ${
                  section.title.toLowerCase() === categoryValue.toLowerCase()
                    ? "text-white bg-[#F99147]"
                    : " text-[#F99147] bg-transparent"
                }   px-3 py-[7px] border border-[#393C49] rounded-lg`}
              >
                {section.title}
              </div>
            ))}
          </div>
          <div className="flex justify-between   mt-6 ">
            <div>
              <p className="font-barlow font-semibold text-[11px] sm:text-[16px] text-white">
                Item
              </p>
            </div>
            <div className="flex items-center gap-16">
              <p className="font-barlow font-semibold text-[11px] sm:text-[16px] text-white">
                Qty
              </p>
              <p className="font-barlow font-semibold text-[11px] sm:text-[16px] text-white">
                Price
              </p>
            </div>
          </div>
        </div>
        <div className=" flex-1  overflow-y-scroll no-scrollbar">
          {selectedValue.map((item, index) => (
            <div className="w-full h-fit mb-5 " key={index}>
              <div className="flex w-full gap-10 items-center justify-between">
                <div className="flex-1">
                  <div className="flex w-full items-center justify-between">
                    <div className="w-full flex gap-2">
                      <div>
                        <img
                          src={item.img}
                          alt="img"
                          className="w-6 h-6 sm:w-[45.33px] sm:h-[41.14px] object-cover rounded-full"
                        />
                      </div>
                      <div>
                        <p className="text-white font-barlow font-medium text-[11px] sm:text-[14px] max-w-[10ch] truncate">
                          {item.recipeName}
                        </p>
                        <p className="text-[#ABBBC2] font-barlow font-medium text-[10px] sm:text-[12px]">
                          {item.selectedSize}
                        </p>
                        <p className="text-[#ABBBC2] font-barlow font-medium text-[10px] sm:text-[12px]">
                          <span className="mr-1">$</span>
                          {item.selectedSizeValue}
                        </p>
                      </div>
                    </div>

                    <div className=" h-12 flex justify-center items-center">
                      <div
                        onClick={() =>
                          decrementQuantity(item.id, index, item.selectedSize)
                        }
                        className="flex bg-[#F99147] justify-center cursor-pointer items-center shrink-0 rounded-sm border-2 border-[#2D303E] h-6 w-5"
                      >
                        <LuMinus className="text-white text-[10px] sm:text-[14px]" />
                      </div>
                      <div className="w-5 h-12 flex justify-center items-center">
                        <p className="text-white font-barlow font-medium text-[11px] sm:text-[16px] select-none">
                          {item.foodPortions.map((portion) =>
                            portion.size === item.selectedSize
                              ? portion.cartQuantity
                              : "",
                          )}
                        </p>
                      </div>
                      <div
                        onClick={() =>
                          incrementQuantity(item.id, index, item.selectedSize)
                        }
                        className="flex cursor-pointer bg-[#F99147] justify-center items-center shrink-0 rounded-sm border-2 border-[#2D303E] h-6 w-5"
                      >
                        <IoMdAdd className="text-white text-[10px] sm:text-[14px]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-10 items-center w-12 h-12 justify-center">
                  <p className="select-none text-white font-barlow font-medium text-[11px] sm:text-[16px]">
                    {item.foodPortions.map((portion) =>
                      portion.size === item.selectedSize
                        ? portion.priceValue
                        : "",
                    )}
                  </p>
                </div>
              </div>

              <div className="flex justify-between gap-10 mt-2.5">
                <div className="flex-1 select-none">
                  <input
                    type="text"
                    placeholder="Order Note..."
                    className=" font-barlow outline-0 font-normal text-[14px] text-[#889898] w-full h-10 sm:h-12 rounded-lg bg-[#2D303E] border border-[#393C49] pl-5"
                  />
                </div>

                <div className="rainbow relative shrink-0 group w-12 h-10 sm:h-12 rounded-lg p-0.5 cursor-pointer overflow-hidden">
                  <div
                    className="flex items-center justify-center w-full h-full rounded-md bg-[#1F1D2B] group-hover:bg-[#F99147] transition duration-700"
                    onClick={() =>
                      deleteItem(item.id, index, item.selectedSize)
                    }
                  >
                    <MdOutlineDeleteOutline className="text-[15px] sm:text-[20px] text-[#F99147] group-hover:text-white duration-700" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className=" border-t border-[#393C49] pt-6">
          <div>
            <div className="flex justify-between items-center">
              <p className="font-barlow text-[10px] sm:text-[14px] text-[#ABBBC2] font-normal">
                Discount
              </p>
              <p className="font-barlow text-[11px] sm:text-[16px] text-[#FFFFFF] font-medium">
                {discount} %
              </p>
            </div>
            <div className="flex justify-between items-center mt-4 mb-[42px]">
              <p className="font-barlow text-[10px] sm:text-[14px] text-[#ABBBC2] font-normal">
                Sub total
              </p>
              <p className="font-barlow  text-[11px] sm:text-[16px] text-[#FFFFFF] font-medium">
                {price} AED
              </p>
            </div>
          </div>
          <button className="cursor-pointer hover:border duration-500 hover:border-[#F99147] w-full h-[40px] sm:h-[50px] rounded-lg hover:bg-transparent hover:text-[#F99147]  bg-[#F99147] font-barlow  text-[11px] sm:text-[16px] text-[#FAFAFA] font-semibold">
            Order now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
