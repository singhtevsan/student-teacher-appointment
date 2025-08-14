import { Link } from "react-router-dom";
import { assests } from "../assests/constants";

const Header  = () => {
    return (
        <div className="sticky top-0 flex justify-between items-center bg-sky-900">
            <span className="w-24">
                <img src={assests.logo} alt="logo" className="block"/>
            </span>
            <ul className="flex justify-evenly text-white text-xl">
                <Link to="/">
                    <li className="mr-4 cursor-pointer">Home</li>
                </Link>
                <li className="mr-4 cursor-pointer">Contact</li>
                <Link to="/about">
                    <li className="mr-4 cursor-pointer">About</li>
                </Link>
            </ul>
        </div>
    )
};

export default Header;