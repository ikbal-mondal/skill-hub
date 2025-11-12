import BannerSlider from "../../Components/BannerSlider/BannerSlider";
import PopularSkills from "../../Components/PopularSkills/PopularSkills";
import TopRated from "../../Components/TopRated/TopRated";
import Testimonials from "../../Components/Testimonials/Testimonials";
import HowItWorks from "../../Components/HowItWorks/HowItWorks";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import UpcomingWorkshops from "../../Components/UpcomingWorkshops/UpcomingWorkshops";

const HomePage = () => {
  const [skills, setSkills] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/skillsData.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error loading skill data:", err));
  }, []);

  const limitedSkills = skills.slice(0, 6);
  return (
    <div className="bg-gray-50" data-aos="fade-right">
      <BannerSlider></BannerSlider>
      <section className="bg-blue-600  mb-4 text-white text-center py-16 px-6">
        <h1 className="text-4xl font-bold mb-4">
          Enjoy <span className="text-yellow-300">Learning</span> from the Best
          Platform
        </h1>
        <p className="max-w-xl mx-auto text-lg mb-6">
          Build new skills, learn from industry experts, and transform your
          career today!
        </p>
      </section>

      <div className="grid gap-8 sm:grid-cols-2 w-11/12 mx-auto lg:grid-cols-3">
        {limitedSkills.map((skill, index) => (
          <PopularSkills
            key={skill.skillId}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            skill={skill}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/all-courses")}
          className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
        >
          View More Courses →
        </button>
      </div>
      <div className="" data-aos="fade-down-right">
        <TopRated></TopRated>
      </div>

      <HowItWorks></HowItWorks>

      <UpcomingWorkshops></UpcomingWorkshops>

      <Testimonials></Testimonials>
    </div>
  );
};

export default HomePage;
