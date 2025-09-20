/* eslint-disable react-refresh/only-export-components */
import PropTypes from "prop-types";
import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";
import { jwtDecode } from "jwt-decode";
// import { food_list } from "../../assets/assets";
export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    const url = "http://localhost:4000"
    const [cartItems, setcartItems] = useState({});
    const [token,setToken] = useState("")
    const [userId, setUserId] = useState("");
    const [food_list,setFoodList] = useState([])

    // Helper function to get auth headers
    const getAuthHeaders = () => {
        return token ? { Authorization: `Bearer ${token}` } : {};
    };

    const addtocart = (itemId) => {
        if (!cartItems[itemId]) {
            setcartItems((prev) => ({ ...prev, [itemId]: 1 }))
        } else {
            setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        }
    }

    const removefromcart = (itemId) => {
        setcartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }

     const getTotalCartAmount = () => {
            let totalAmount = 0;
            for (const item in cartItems) {
                if (cartItems[item] > 0) {
                    let itemInfo = food_list.find((product) => product._id === item);
                    totalAmount += itemInfo.price * cartItems[item];
                }
    
            }
            return totalAmount;
    
        }
        const fetchFoodList = async () => {
            const response = await axios.get(url+"/api/food/list");
            setFoodList(response.data.data)
        }
        
    useEffect(()=>{
        // Update userId whenever token changes
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUserId(decoded.id);
            } catch (error) {
                console.error("Error decoding token:", error);
                setToken("");
                setUserId("");
                localStorage.removeItem("token");
            }
        } else {
            setUserId("");
        }
    },[token]);
    
    useEffect(()=>{
        async function loadData() {
            await fetchFoodList();
            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
            }
        }
        loadData();
    },[])

    const contextValue = {
        food_list,
        cartItems,
        setcartItems,addtocart,removefromcart,getTotalCartAmount,url, token,
        setToken,
        userId,
        getAuthHeaders
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )

}
StoreContextProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export default StoreContextProvider;