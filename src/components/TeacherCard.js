
const TeacherCard = (props) => {
    const {image,name,speciality,experience} = props.item;
    return (
        <div className="w-48 p-4 rounded flex-col justify-center items-center bg-white">
            <div className="border-2">
                <img src={image} alt="icon" className=""/>
            </div>
            <div className="text-center font-semibold text-lg m-1">
                <h1>{name}</h1>
                <h1>{speciality}</h1>
                <h1>{experience}</h1>
            </div>
        </div>
    )
};

export default TeacherCard;