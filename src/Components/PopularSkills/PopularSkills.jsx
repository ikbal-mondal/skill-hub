import { Star } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const PopularSkills = ({ skill }) => {
  const { skillName, price, rating, image, description, category, skillId } =
    skill;

  return (
    <>
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100 flex flex-col"
      >
        <img
          src={image}
          alt={skillName}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />

        <div className="flex-grow">
          <h3 className="text-lg font-semibold mb-1">{skillName}</h3>
          <p className="text-sm text-gray-500 mb-2">{category}</p>
          <p className="text-gray-600 text-sm mb-3">
            {description.length > 100
              ? description.slice(
                  0,
                  description.slice(0, 70).lastIndexOf(" ")
                ) + "..."
              : description}
          </p>
        </div>

        <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-100">
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span className="ml-1 text-gray-800 font-medium">{rating}</span>
          </div>
          <div>
            <span className="text-blue-600 font-bold">Price: ${price}</span>
          </div>
        </div>

        <Link
          to={`/skill-details/${skillId}`}
          className="mt-4 cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all text-center font-medium"
        >
          View Details
        </Link>
      </div>
    </>
  );
};

export default PopularSkills;
