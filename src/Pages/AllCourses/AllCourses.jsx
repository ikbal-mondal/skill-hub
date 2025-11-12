import React, { useEffect, useState } from "react";
import PopularSkills from "../../Components/PopularSkills/PopularSkills";

const AllCourses = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch("/skillsData.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error loading all course data:", err));
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">All Skill Courses</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through all available skill-based courses and start learning
            today.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <PopularSkills key={skill.skillId} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllCourses;
