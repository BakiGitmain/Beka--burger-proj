import React from "react";
import axios from "axios";
import Header from "./components/header";
import burger from "./assets/Upperburger.png";
import { FaArrowRightLong } from "react-icons/fa6";
function App() {



  return (

    <div>
      <Header />
          <div className="upperbody-box">
            <div className="upper-title">
              <h1 className="main-title">Fresh, Juicy and <span className="span-title">Legendary</span></h1>
              <h2 className="main-title-h2">From the first bite to the last, experience juicy perfection, bold flavors, and a taste you'll never forget.</h2>

            <button className="order-btn">
              Order Now <FaArrowRightLong className="arrow" />
            </button>
            
            </div>
            <div className="burger-wrapper">
              <img src={burger} className="burger-img" />
            </div>
          </div>
    </div>
  );
}

export default App;