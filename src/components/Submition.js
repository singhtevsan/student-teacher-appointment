import { useSelector } from "react-redux";
import { assests } from "../assests/constants";
import dates from "../assests/constants";
import { slots } from "../assests/constants";

const Submition = () => {

  const details = useSelector((store) => store?.student);
  const {teacher_name, teacher_subject,student_name,student_class,date,slot} = details;
  if(student_name == null || student_class==null || slot==null || dates==null){
    return(
      <div className="flex mx-auto justify-center mt-2">
        <div className="w-[80%] h-[40vh] border-2 flex justify-center items-center">
            <img src={assests.cross_1} alt="" />
            <h1 className="text-4xl font-bold">Fill the form correctly</h1>
        </div>
      </div>
    )
  }
  return (
    <div className="flex mx-auto justify-center mt-2 ">
      <div className="w-[80%] border-2 flex flex-col justify-center items-center">
        <img src={assests.tick_1} alt="" />
          <h1 className="text-3xl font-bold">Your Appointment has sumbited successfully</h1>
        <div className="m-4 flex flex-col justify-center items-center">
          <h1 className="text-lg font-semibold">Teacher: {teacher_name}</h1>
          <h1 className="text-lg font-semibold">Subject: {teacher_subject}</h1>
          <h1 className="text-lg font-semibold">Your Name: {student_name}</h1>
          <h1 className="text-lg font-semibold">Your Standard: {student_class}</h1>
          <h1 className="text-lg font-semibold">Date: {dates[date]}</h1>
          <h1 className="text-lg font-semibold">Slot: {slots[slot]}</h1>
        </div>
      </div>
    </div>
  )
}

export default Submition