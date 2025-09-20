import PropTypes from "prop-types";
import { menu_list } from "../assets/assets";
import "./header/menu.css";

const Menu = ({ category, setCategory }) => {
    return (
        <div className="flex flex-col gap-[20px]" id="menu">
            <h1 className="text-[#262626] text-3xl font-bold">Explore Our Menu </h1>
            <p className="max-w-[60%] columns text-[#808080] font-bold">Choose From a Diverse Menu Featuring a Delectable Array of Dishes. Our Mission Is To Satisfy Your Craving And Elevate Your Dining Experience, One Delicious Meal At a Time.</p>
            <div className="menu">
                {menu_list.map((items, index) => (
                    <div 
                        key={items.menu_name} 
                        onClick={() => setCategory(prev => prev === items.menu_name ? "All" : items.menu_name)}
                    >
                            <img
                            className={`w-[7.5vw] min-w-[80px] cursor-pointer rounded-full transition duration-200 ${category === items.menu_name ? "border-solid border-[4px] border-red-600 p-[2px] rounded-[2px]" : ""}`}
                                src={items.menu_image}
                            alt={items.menu_name}
                            />
                            <p className="mt-[10px] text-[#747474] text-[max(1.4vw,16px)] cursor-pointer">{items.menu_name}</p>
                        </div>
                ))}
            </div>
            <hr className="my-[10px] mx-[0px] h-[2px] bg-[#e2e2e2] border-none" />
        </div>
    )
}

Menu.propTypes = {
    category: PropTypes.string.isRequired,   
    setCategory: PropTypes.func.isRequired,
};

export default Menu
