/* eslint-disable react/prop-types */
import PropTypes from "prop-types";
import { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({category}) =>  {
    const { food_list } = useContext(StoreContext)
    return (
        <div className="mt-[30px]">
            <h2 className="text-[max(2vw,24px)] font-semibold">Top Dishes Near You </h2>
            <div className="grid  grid-cols-[repeat(auto-fill,minmax(240px,1fr))] mt-[30px] gap-[30px] gap-y-[50px] ">
                {food_list.map((items, index) => {
                    if(category==="All"|| category===items.category){
                        
                        return<FoodItem key = { index } id = {items._id
                    } name = { items.name } image = { items.image } description = { items.description } price = { items.price } />
                    }
                })}
            </div>
        </div>
    )
}

export default FoodDisplay


FoodDisplay.PropTypes = {
    category: PropTypes.string.isRequired,
}