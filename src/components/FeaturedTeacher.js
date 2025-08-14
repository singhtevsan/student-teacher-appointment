import { Link } from "react-router-dom";
import { teachers } from "../assests/constants"
import TeacherCard from "./TeacherCard";

const FeaturedTeacher = () => {
    const featured = teachers.filter((teacher) => teacher.featured===true);
    return (
        <div className="m-1 p-2">
            <h1 className="m-4 text-xl text-bold">Featured Teachers</h1>
            <div className="grid grid-cols-4 gap-4 place-items-center">
                {
                    featured.map((teacher,index) => {
                    return (
                        <Link to={"/teacher/" + teacher.speciality + "/" + teacher.id} key={index} className="w-48 p-0 m-0">
                            <TeacherCard item={teacher}  />
                        </Link>
                    )
                    })
                }
            </div>
            
            <Link to="/teachers/all" className="">
                <div className="flex justify-center items-center">
                    <button className="bg-blue-700 w-[80%] m-4 p-2 text-white text-center text-xl rounded-lg">
                        All Teachers
                    </button>
                </div>
            </Link>
        
        </div>
    )
};

export default FeaturedTeacher;