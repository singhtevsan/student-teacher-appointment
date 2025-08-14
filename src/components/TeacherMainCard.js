import { Link } from "react-router-dom";

const TeacherMainCard = ({teacher}) => {
    const {id, name, image, gender, speciality, experience} = teacher;
    return (
        <div className="bg-white m-2 mx-auto w-[60%] rounded-lg" >
           <div className="flex">
             <div className="flex w-[80%]">
                <div className="p-4 border-2 m-2">
                    <img src={image} alt="icon" className="block w-44"/>
                </div>
                <div className="flex flex-col justify-center text-left m-1 p-1">
                    <h1 className="font-bold">Teacher Id: {id}</h1>
                    <h1 className="font-bold">Name: {name}</h1>
                    <h1 className="font-bold">Gender: {gender}</h1>
                    <h1 className="font-bold">Subject: {speciality}</h1>
                    <h1 className="font-bold">Experience: {experience}</h1>
                </div>
            </div>
            <div className="flex items-end text-right w-[30%]">
                <Link to={"/teacher/"+ speciality + "/" + id} >
                    <button className="m-4 mx-6 p-4 bg-green-600 rounded-lg text-white font-bold">Book Slot</button>
                </Link>
            </div>
           </div>
        </div>
    )
};

export default TeacherMainCard;