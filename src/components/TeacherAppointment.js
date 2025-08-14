import { Link, useParams } from "react-router-dom";
import { teachers } from "../assests/constants";
import { slots } from "../assests/constants";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { addSubmitDetails } from "../utils/studentSlice";
import dates from "../assests/constants";


const TeacherAppointment = () => {

    const {id} = useParams();
    
    const dispatch = useDispatch();
    const student_name = useRef();
    const student_class = useRef();

    const [chooseDate, setChooseDate] = useState();
    const [chooseSlot, setChooseSlot] = useState();
    const [chooseGender, setChooseGender] = useState();

    const handleDate = (index) => {
        setChooseDate(index);
    }
    const handleSlot = (index) => {
        setChooseSlot(index);
    }
    const handleGender = (gender) => {
        setChooseGender(gender);
    }
    const handleSubmition = () => {
        dispatch(addSubmitDetails({
            teacher_name: name,
            teacher_subject: speciality,
            student_name: student_name.current.value,
            student_class: student_class.current.value,
            date: chooseDate,
            slot: chooseSlot,
        }))
    }

    const teacher = teachers.filter((item) => item.id==id)

    const {name,image,gender,speciality,experience} = teacher[0];

    return (
        <div className="flex justify-center bg-gray-200">
            <div className="w-[60%] bg-white border-2 p-4 mt-2">
                <h1 className="font-bold text-3xl m-2 text-center">Choose Your Slot Carefully</h1>
                <div className="flex flex-col justify-center items-center m-4">
                    <img src={image} alt="icon" className="w-52 border-2 p-2"/>
                    <div className="m-2 font-bold text-lg text-center">
                        <h1>Teacher Id: {id}</h1>
                        <h1>Name: {name}</h1>
                        <h1>Gender: {gender}</h1>
                        <h1>Subject: {speciality}</h1>
                        <h1>Experience: {experience}</h1>
                    </div>
                </div>
                <h1 className="font-bold text-lg mt-2">Choose Date</h1>

                <div className="flex overflow-x-scroll">
                    <div className="flex ">
                        {
                            dates.map((day,index)=>{
                                return(
                                    <div key={index} className={`w-24 h-24  font-semibold m-2 rounded-lg border-2 flex justify-center items-center ${index===chooseDate ? 'active' : ''} hover:bg-blue-700 hover:text-white`}  onClick={()=>handleDate(index)}>
                                        <span >{day}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                <h1 className="font-bold text-lg mt-2">Choose Time Slot</h1>

                <div className=" mx-auto">
                    <div className="grid grid-cols-3 items-center justify-center">
                        {
                            slots.map((item,index)=>{
                                return (
                                    <div key={index} className={`font-semibold flex justify-center items-center h-10 m-2 rounded-lg border-2 ${index===chooseSlot ? 'active' : ''} hover:bg-blue-700 hover:text-white  `} onClick={()=>handleSlot(index)}>
                                        <span >{item}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                <div>
                    <h1 className="font-bold text-lg mt-2">Student Details</h1>
                    <form className="w-[50%] mx-auto m-5">
                        <input ref={student_name} required className="h-10 w-full m-2 border-2 p-2 rounded bg-gray-300" type="text" placeholder="Enter Name"/>
                        <input ref={student_class} required className="h-10 w-full m-2 border-2 p-2 rounded bg-gray-300" type="text" placeholder="Enter Class"/>
                        <h1 className="p-2 font-bold text-lg">Select Gender</h1>
                        <div className="w-full flex justify-between p-2 m-2">
                            <span className={`bg-blue-700 text-white font-semibold flex justify-center items-center h-10 px-2 rounded-lg border-2 ${chooseGender==='male' ? 'active' : 'non-active'}`}
                            onClick={()=>handleGender('male')}>Male</span>
                            <span className={`bg-pink-700 text-white font-semibold flex justify-center items-center h-10 px-2 rounded-lg border-2 ${chooseGender==='female' ? 'active' : 'non-active'} `}
                            onClick={()=>handleGender('female')}>Female</span>
                        </div>
                    </form>
                </div>
                <div>
                    <Link to="/student/submit">
                        <button className="bg-blue-900 border-2 rounded-lg h-10 w-full text-white font-semibold"
                        onClick={handleSubmition}>Submit
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
};

export default TeacherAppointment;