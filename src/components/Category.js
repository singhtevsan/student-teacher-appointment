import CategoryCard from "./CategoryCard";
import { subjectData } from "../assests/constants";


const Category = () => {
    return (
        <div className="m-1 p-2">
            <h1 className="m-4 text-xl text-bold">Select Subject</h1>
                <div className="flex overflow-x-scroll">
                    {
                        subjectData.map((category,index) => {
                            return <CategoryCard category={category}  key={index}/>
                        })
                    }
                </div>
        </div>
    )
};

export default Category;