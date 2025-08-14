import { assests } from "../assests/constants"

const Banner = () => {
    return (
        <div className="flex justify-center w-full bg-gradient-to-b from-black" >
            <div className="w-[80%]">
                <img src={assests.main_banner} alt="banner" className="object-cover" />
            </div>
        </div>
    )
};

export default Banner;