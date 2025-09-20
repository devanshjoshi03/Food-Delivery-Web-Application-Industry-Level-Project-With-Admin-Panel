import { Route, Routes } from 'react-router-dom'
import Footer from "./Components/footer/Footer"
import Navbar from './Components/Navbar/Navbar'
import Cart from './Pages/cart/Cart'
import Home from './Pages/home/home'
import Placeorder from './Pages/PlaceOrder/Placeorder'
import Payment from './Pages/Payment/Payment'
import { useState } from 'react'
import LoginPop from './Components/Login-PopUp/LoginPop'
// import Verify from './pages/Verify/Verify'
import MyOrders from './Pages/MyOrders/MyOrders.jsx'
import ThankYou from './Pages/ThankYou/ThankYou'

function App() {
  
const [Showlogin, setShowlogin] = useState(false);

  return (
    <>
    {Showlogin?<LoginPop setShowlogin={setShowlogin} />:<></>}
    <div className='app'>
      <Navbar setShowlogin={setShowlogin} Showlogin={Showlogin}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<Placeorder/>}/>
        <Route path='/payment' element={<Payment />} />
        {/* <Route path='/verify' element={<Verify />} /> */}
          <Route path='/myorders' element={<MyOrders />} />
        <Route path='/thank-you' element={<ThankYou />} />
      </Routes>
    </div>
    <div>
      <Footer/>
    </div>
    </>
  )
}

export default App
