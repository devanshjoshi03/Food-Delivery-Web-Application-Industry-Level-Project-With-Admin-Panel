import { assets } from "../../assets/assets";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-6 mt-[100px]" id="footer">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                {/* Logo & Copyright */}
                <div className="text-center md:text-left">
            {/* <img src={assets.logo}alt="" /> */}
                    <p className="text-sm mt-1"> Zomato. &copy;  All rights reserved.</p>   
                </div>

                {/* Navigation Links */}
                <div className="flex flex-col space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-gray-400">Home</a>
                    <a href="#" className="hover:text-gray-400">Menu</a>
                    <a href="#" className="hover:text-gray-400">Delivery</a>
                    <a href="#" className="hover:text-gray-400">Privacy Policy</a>
                </div>

                {/* Social Media Icons */}
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-gray-400">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" alt="Facebook" className="w-6 h-6" />
                    </a>
                    <a href="#" className="hover:text-gray-400">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" className="w-6 h-6" />
                    </a>
                    <a href="#" className="hover:text-gray-400">
                        <img src={assets.twitter_icon} alt="Twitter" className="w-6 h-6" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
