import "./header/Header.css"
const Header = () => {
    return (
        <>
            <div className=" bg-[url('/header_img.png')] bg-no-repeat bg-contain relative h-[34vw] my-[30px] mx-auto">
            <div className="hello">

                <div className="absolute flex flex-col items-start gap-[1.5vw] max-w-[50%] bottom-[10%] left-[6vw]">
                    <h1 className="text-[max(4.2vw,22px)] font-meduim text-white font-bold">Order Your Favourite Food Here</h1>
                    <p className="text-white text-[1vw] ">Choose From A Diverse Menu Featuring a delectable array of dishes Crafted with the finest ingredients and culinary expertise. Our Mission Is To Satisfy Your Cravings And Elevate Your Dining Experience, One Delicious Meal At a Time.</p>
                    <button className=" cursor-pointer flex items-center justify-center border-none text-[#747474] font-medium px-[2.3vw] py-[1vw] bg-white text-[max(1vw,13px)] rounded-[50px] text-center hover:bg-[#FFD700] transition duration-300 hover:text-black">
                        View Menu
                    </button>
            </div>

                </div>
            </div>
        </>
    )
}

export default Header
