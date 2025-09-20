import PropTypes from "prop-types";
import { useContext } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../Context/StoreContext";
import "./food.css";

const FoodItem = ({ name, price, description, image,id}) => {
    const { cartItems, addtocart, removefromcart,url }=useContext(StoreContext);
    return (
        <div className="food">
            <div className="relative ">
                <img className="img" src={url+"/images/"+image} alt="" />
                {
                    !cartItems[id] ? <img className="w-[35px] absolute bottom-[15px] right-[15px] cursor-pointer rounded-[50%]" onClick={() => addtocart(id)} src={assets.add_icon_white} alt="" /> :
                        <div className="absolute bottom-[15px]  right-[15px] flex items-center gap-[10px] p-[6px] rounded-[50px] bg-white">
                            <img className="w-[30px] " onClick={() => removefromcart(id)} src={assets.remove_icon_red} alt="" />
                            <p>{cartItems[id]}</p>
                            <img className="w-[30px] " onClick={() => addtocart(id)} src={assets.add_icon_green} alt="" />
                        </div>
                }
            </div>
            <div className="hello">

                <div className="flex justify-between items-center mb-[10px]">
                    <p className="text-[20px]  font-bold">{name}</p>
                    <img className="w-[70px]" src={assets.rating_starts} alt="" />
                </div>
                <p className="text-[#676767] text-[15px]">
                    {description}
                </p>
                <p className="text-[#ff6347] text-[22px] font-meduim mt-[10px] mr-0">${price}</p>
            </div>
        </div>
    );
};

FoodItem.propTypes = {
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
};

export default FoodItem;

