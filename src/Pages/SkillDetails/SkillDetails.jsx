import React, { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { Star } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { ArrowLeft, BookOpen } from "lucide-react";
const SkillDetails = () => {
  const skill = useLoaderData();
  const { id } = useParams();

  const filterSkill = skill.filter((skillCourse) => skillCourse.skillId == id);
  console.log(filterSkill);

  const {
    skillName,
    providerName,
    providerEmail,
    price,
    rating,
    slotsAvailable,
    description,
    image,
    category,
  } = filterSkill[0] || {};

  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Session booked successfully!");
    setFormData({ name: "", email: "" });
  };

  return (
    <section className="py-8 bg-gray-50 ">
      <Toaster position="top-center" />
      <div className="flex max-w-6xl mx-auto mb-4 items-center justify-between bg-white shadow-md px-4 py-3 border-b border-gray-200">
        <Link
          to="/"
          className="flex items-center text-gray-700 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          <span className="font-medium">Go Back</span>
        </Link>

        <div className="flex items-center text-gray-800 font-semibold">
          <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
          <span>Course Details</span>
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden mb-10 flex flex-col md:flex-row">
          <div className="md:w-1/2">
            <img
              src={image}
              alt={skillName}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-3">{skillName}</h1>
              <p className="text-gray-600 mb-3">{description}</p>

              <div className="flex items-center mb-4">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-400 mr-1" />
                <span className="font-semibold">{rating}</span>
                <span className="text-gray-500 ml-2">({category})</span>
              </div>

              <p className="text-gray-800 font-medium mb-2">
                Provider:{" "}
                <span className="text-blue-600 font-semibold">
                  {providerName}
                </span>
              </p>
              <p className="text-gray-600 mb-2">
                Email: <span className="text-gray-800">{providerEmail}</span>
              </p>
              <p className="text-gray-600 mb-2">
                Slots Available:{" "}
                <span className="text-green-600 font-medium">
                  {slotsAvailable}
                </span>
              </p>
              <p className="text-xl font-semibold text-blue-600 mt-2">
                Price: ${price}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Book a Session</h2>

          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2 text-center mt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all font-semibold"
              >
                Submit Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SkillDetails;
