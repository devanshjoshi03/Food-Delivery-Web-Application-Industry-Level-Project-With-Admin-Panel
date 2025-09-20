import React from 'react'
import { assets } from '../../assets/assets'

const mobileApp = () => {
  return (
    <>
    <div className='mx-auto my-auto mt-[100px] text-[max(3vw,20px)] text-center font-medium 'id='app'>

    <p>For Better Experience Download Our App</p>
    <div className='mx-auto my-auto flex items-center ml-[355px] gap-[max(2vw,10px)] mt-[40px]'>
        <img className=" w-[max(30vw,120px)] max-w-[180px] hover:scale-105 transition duration-500 cursor-pointer" src={assets.play_store} alt="" />
        <img className=" w-[max(30vw,120px)] max-w-[180px] hover:scale-105 transition duration-500 cursor-pointer" src={assets.app_store} alt="" />
    </div>
    </div>
    </>
  )
}

export default mobileApp
