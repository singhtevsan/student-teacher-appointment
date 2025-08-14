import { useParams } from "react-router-dom";
import { teachers } from "../assests/constants";
import TeacherMainCard from "./TeacherMainCard";

const Teachers = () => {
    const {type} = useParams();
    let filterd_teachers;

    type === "all" ? (filterd_teachers = teachers) : (
        filterd_teachers = teachers.filter((teacher) => teacher.speciality===type)
    );

    return (
        <div className="w-[80%] mx-auto m-2">
            <div className="bg-gray-200 p-4 rounded-xl ">
                <h1 className="text-center font-bold text-2xl m-4">Teachers Available for type: {type.toUpperCase()}</h1>
                <div className="flex flex-col justify-center">
                    {
                        filterd_teachers.map((teacher,index)=><TeacherMainCard teacher={teacher} key={index} />)
                    }
                </div>
                
            </div>
        </div>
    )
};

export default Teachers;