import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../Components/Context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';



const MyOrders = () => {

    const {url, token, getAuthHeaders} = useContext(StoreContext);
    const [Data,setData] = useState([]);

    const fetchOrders = async () => {
        try {
            const response = await axios.post(
                url+"/api/order/userorders",
                {},
                { headers: getAuthHeaders() }
            );
            setData(response.data.data);
            console.log(response.data.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
            if (error.response?.status === 401) {
                // Handle unauthorized error
                localStorage.removeItem("token");
                window.location.reload();
            }
        }
    }

    useEffect(()=>{
        if (token) {
            fetchOrders();
        }
    },[token])

  return (
    <div className='my-orders'>
        <h2 className='myordersp'>My Orders</h2>
        <div className="container">
            {Data && Data.length > 0 ? Data.map((order,index)=>{ 
            return (
                <div key={index} className='my-orders-order'>
                    <div className="order-items-images">
                        {order.items && order.items.map((item, itemIndex) => (
                            <img 
                                key={itemIndex} 
                                src={`${url}/images/${item.image}`} 
                                alt={item.name}
                                className="order-item-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = assets.parcel_icon;
                                }}
                            />
                        ))}
                    </div>
                    <p>{order.items && order.items.map((item,index)=>{
                        if (index === order.items.length-1) {
                            return item.name+" x "+item.quantity
                        }
                        else{
                            return item.name+" x "+item.quantity+","
                        }
                    })}</p>
                    <p>${order.amount}.00</p>
                    <p>Items: {order.items ? order.items.length : 0}</p>
                    <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                    <button onClick={fetchOrders}>Track Order</button>
                </div>
                
                )
            }) : <p>No orders found</p>}
        </div>
    </div>
  )
}

export default MyOrders