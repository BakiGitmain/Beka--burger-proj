import React from "react";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";
import burger from "../assets/Upperburger.png";
import burger1 from "../assets/burger1.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { FaHamburger } from "react-icons/fa";
import { RiCustomerService2Line } from "react-icons/ri";
function Home() {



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
          <div className="popular-box">
            <div className="popular-text">
              <h1>Popular <span>Burgers</span></h1>
              <a href="#">View All <FaArrowRightLong className="arrow-view" /> </a>
            </div>
            <div className="popular-cards">
              <div className="card">
                <img src={burger1} alt="Classic Cheeseburger" />
                <h3>Classic Cheeseburger</h3>
                <p>Juicy beef patty, melted cheese, lettuce, tomato, and our special sauce on a toasted bun.</p>
                <h2>ETB 450</h2>
                    <div className="cart-box1">
                        <button className="chartbtn1">
                            <FaCartArrowDown /> Add to Chart
                        </button>
                    </div>
              </div>
            </div>
            <div className="popular-cards">
              <div className="card">
                <img src={burger1} alt="Classic Cheeseburger" />
                <h3>Classic Cheeseburger</h3>
                <p>Juicy beef patty, melted cheese, lettuce, tomato, and our special sauce on a toasted bun.</p>
                <h2>ETB 450</h2>
                    <div className="cart-box1">
                        <button className="chartbtn1">
                            <FaCartArrowDown /> Add to Chart
                        </button>
                    </div>
              </div>
            </div>
                        <div className="popular-cards">
              <div className="card">
                <img src={burger1} alt="Classic Cheeseburger" />
                <h3>Classic Cheeseburger</h3>
                <p>Juicy beef patty, melted cheese, lettuce, tomato, and our special sauce on a toasted bun.</p>
                <h2>ETB 450</h2>
                    <div className="cart-box1">
                        <button className="chartbtn1">
                            <FaCartArrowDown /> Add to Chart
                        </button>
                    </div>
              </div>
            </div>
            <div className="underline"></div>
            <div className="delivery-box">
              <div className="delivery-cards">
                <div className="dilivery-icon">
                <MdOutlineDeliveryDining />
              </div>
              <div className="delivery-titles">
                <h3>Fast Delivery</h3>
                <p>10-30 min on your door</p>
              </div>
              
              </div>
              
            </div>
                        <div className="delivery-box">
              <div className="delivery-cards">
                <div className="dilivery-icon">
                <FaHamburger />
              </div>
              <div className="delivery-titles">
                <h3>Fresh Ingredients</h3>
                <p>Made with quality & fresh daily</p>
              </div>
              
              </div>
              
            </div>
                        <div className="delivery-box">
              <div className="delivery-cards">
                <div className="dilivery-icon">
                <RiCustomerService2Line />
              </div>
              <div className="delivery-titles">
                <h3>Fast Support</h3>
                <p>Always here to help</p>
              </div>
              
              </div>
              
            </div>
            
          </div>
          <div className="underline"></div>
        <Footer />
    </div>
  );
}

export default Home;