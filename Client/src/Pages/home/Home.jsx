import { useState } from "react";
import FoodDisplay from "../../Components/FoodDisplay/FoodDisplay";
import Header from "../../Components/Header";
import Menu from "../../Components/Menu";
import MobileApp from "../../Components/MobileApp/mobileApp";

const Home = () => {
    const [category, setCategory] = useState("All");
    return (
        <div>
            <Header />
            <Menu category={category} setCategory={setCategory}/>
            <FoodDisplay category={category}/>
            <MobileApp/>
        </div>
    )
}

export default Home
