import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";
import burger from "../assets/Upperburger.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { FaHamburger } from "react-icons/fa";
import { RiCustomerService2Line } from "react-icons/ri";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../index.css";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const { addToCart } = useContext(CartContext);
  // 🔥 FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/burgers");
        setItems(res.data);
      } catch (err) {
        console.log("Error:", err);
      }
    };

    fetchData();
  }, []);

  // 🔥 FILTER ONLY POPULAR
const popularItems = items.filter(
  (item) => item.is_popular === true
);
console.log(items);
  return (
    <div>
      <Header />

      {/* HERO */}
      <div className="upperbody-box">
        <div className="upper-title">
          <h1 className="main-title">
            Fresh, Juicy and <span className="span-title">Legendary</span>
          </h1>
          <h2 className="main-title-h2">
            From the first bite to the last, experience juicy perfection,
            bold flavors, and a taste you'll never forget.
          </h2>

          <button className="order-btn" onClick={() => navigate("/menu")}>
            Order Now <FaArrowRightLong className="arrow" />
          </button>
        </div>

        <div className="burger-wrapper">
          <img src={burger} className="burger-img" />
        </div>
      </div>

      {/* POPULAR SECTION */}
      <div className="popular-box">
        <div className="popular-text">
          <h1>
            Popular <span>Burgers</span>
          </h1>
          <a href="/menu">
            View All <FaArrowRightLong className="arrow-view" />
          </a>
        </div>

        {/* 🔥 DYNAMIC CARDS */}
        <div className="popular-cards-container">
          {popularItems.length === 0 ? (
            <p style={{ color: "#aaa" }}>No popular items yet</p>
          ) : (
            popularItems.map((item) => (
              <div className="popular-cards" key={item.id}>
                <div className="card">
                  <img src={item.image_url} alt={item.name} />
                  {item.is_popular && (
                    <span className="badge-popular">Popular</span>
                  )}
                  <h3>{item.name}</h3>
                  <p>{item.description || "Delicious and fresh made just for you."}</p>
                  <h2>ETB {item.price}</h2>

                  <div className="cart-box1">
                  <button
                    className="chartbtn1"
                    onClick={() => {
                      addToCart(item);
                      toast.success(`${item.name} added to cart`);
                    }
                      
                    }
                  >
                    <FaCartArrowDown /> Add to Cart
                  </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="underline"></div>

        {/* DELIVERY */}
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