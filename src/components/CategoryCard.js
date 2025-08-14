import { Link } from "react-router-dom";

const CategoryCard = ({category}) => {
    return (
        <div className="flex">
                <Link to={"/teachers/" + category.subject}>
                    <div className="w-[200px] h-[100px] bg-blue-950 m-1 rounded flex justify-center items-center">
                        <span className="text-bold text-xl text-white">{category.subject}</span>
                    </div>
                </Link>
        </div>
    )
};

export default CategoryCard;