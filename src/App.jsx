import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ChefContext } from "./context/ChefContext";
import { useEffect, useState } from "react";
import dishes from "./dishes";
import { ToastContainer } from "react-toastify";
import Welcome from "./components/Welcome";
import Sidebar from "./components/Sidebar";
import ChefKitchen from "./pages/ChefKitchen";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2000); // 3 seconds

    return () => clearTimeout(timer); // cleanup
  }, []);

  const [close, setClose] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [allDishes, setAllDishes] = useState(dishes);
  const [cartItems, setCartItems] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [category, setCategory] = useState("today special");
  const [categoryItems, setCategoryItems] = useState([]);
  const [orderType, setOrderType] = useState("dine in");
  const [size, setSize] = useState("");
  const [addDish, setAddDish] = useState([]);

  return (
    <ChefContext.Provider
      value={{
        close,
        setClose,
        cartItems,
        setCartItems,
        allDishes,
        setAllDishes,
        cartCount,
        setCartCount,
        inputValue,
        setInputValue,
        category,
        setCategory,
        categoryItems,
        setCategoryItems,
        orderType,
        setOrderType,
        size,
        setSize,
        addDish,
        setAddDish,
      }}
    >
      <Router>
        <ToastContainer
          position="bottom-left"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
        />
        <Routes>
          <Route
            path="/"
            element={showWelcome ? <Welcome /> : <ChefKitchen />}
          />
          <Route path="/sidebar" element={<Sidebar />} />
        </Routes>
      </Router>
    </ChefContext.Provider>
  );
}

export default App;
