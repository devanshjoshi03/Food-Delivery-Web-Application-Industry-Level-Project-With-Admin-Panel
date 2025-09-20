import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import './Navbar.css'
import { Link,useNavigate } from "react-router-dom";
import { StoreContext } from "../Context/StoreContext";
import { useLocation } from 'react-router-dom';

export default function Navbar({setShowlogin,Showlogin}) {

    const navigate = useNavigate();

  const logout = () => {
      localStorage.removeItem("token");
      setToken("");
      navigate("/")
    }
  
  const location = useLocation();
  const [Menu, setMenu] = useState("home");
  const {getTotalCartAmount,token,setToken}=useContext(StoreContext);

  
  return (
    <>
      <div className=" Navbar pt-5 pr-0 flex justify-between items-center">
       <Link to='/'>
        <img
          src={assets.logo}
          alt="no logo"
          className="w-[150px] md:w-[140px]"
        /></Link>
        <ul className=" cursor-pointer flex list-none gap-[20px] text-[#49557e] text-[18px] lg:gap-[20px] md:text-[15px]">
          <Link to='/'
            onClick={() => setMenu("home")}
            className={
              Menu === "home" && location.pathname === '/'
                ? "active:pb-[2px] border-b-[2px] border-solid border-[#49557e]"
                : "hover:text-[#FF6347] transition-colors duration-300"
            }
          >
            Home
          </Link>
          <a href="#menu"
            onClick={() => setMenu("Menu")}
            className={
              Menu === "Menu" && location.pathname === '/'
                ? "active:pb-[2px] border-b-[2px] border-solid border-[#49557e]"
                : "hover:text-[#FF6347] transition-colors duration-300"
            }
          >
            Menu
          </a>
          <a href="#app"
            onClick={() => setMenu("Mobile-App")}
            className={
              Menu === "Mobile-App" && location.pathname === '/'
                ? "active:pb-[2px] border-b-[2px] border-solid border-[#49557e]"
                : "hover:text-[#FF6347] transition-colors duration-300"
            }
          >
            Mobile-App
          </a>
          <a href="#footer"
            onClick={() => setMenu("Contact Us")}
            className={
              Menu === "Contact Us" && location.pathname === '/'
                ? "active:pb-[2px] border-b-[2px] border-solid border-[#49557e]"
                : "hover:text-[#FF6347] transition-colors duration-300"
            }
          >
            Contact Us
          </a>
        </ul>
        <div className="items-center gap-[40px] flex">
          <img src={assets.search_icon} alt="" />{" "}
          <div>
            <div className="relative">
             <Link to='/cart' onClick={() => setMenu("cart")}> <img className="" src={assets.basket_icon} alt="" /></Link>
              <div className={getTotalCartAmount()===0?"":"absolute min-w-2.5 min-h-2.5 bg-[#FF6347] rounded-[5px] top-[-6px] right-[-8px] "}></div>
            </div>
          </div>
          {!token?<div className="flex items-center justify-center cursor-pointer bg-transparent text-[16px] text-[#49557e] border-solid border-2 border-[#FF6347] px-9 py-2 rounded-full transition duration-300 hover:bg-[#fff4f2]">
            <button onClick={()=>setShowlogin(true)}>Sign In</button>
          </div>:
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
                <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                <hr />
                <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
              </ul>

            </div>}
          
        </div>
      </div>
    </>
  );
}
