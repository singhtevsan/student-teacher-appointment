import Banner from "./Banner";
import Category from "./Category";
import FeaturedTeacher from "./FeaturedTeacher";
const Main = () => {
    return (
        <div className="w-[90%] border-2 mx-auto">
            <div className=" bg-gray-200">
                <Banner />
                <Category />
                <FeaturedTeacher />
            </div>
        </div>
    )
}


export default Main;