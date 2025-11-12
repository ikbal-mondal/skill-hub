import React from "react";

const providers = [
  {
    id: 1,
    name: "Alice Green",
    skill: "React Instructor",
    rating: 4.9,
    image:
      "https://media.istockphoto.com/id/597958694/photo/young-adult-male-student-in-the-lobby-of-a-university.jpg?s=612x612&w=0&k=20&c=QaNEzmcKrLJzmwOcu2lgwm1B7rm3Ouq2McYYdmoMGpU=",
  },
  {
    id: 2,
    name: "John Smith",
    skill: "UX Designer",
    rating: 4.8,
    image:
      "https://www.shutterstock.com/image-photo/smart-arab-guy-student-backpack-260nw-2037473489.jpg",
  },
  {
    id: 3,
    name: "Linda Rose",
    skill: "SEO Expert",
    rating: 4.7,
    image:
      "https://media.istockphoto.com/id/915669474/photo/portrait-of-a-beautiful-asian-girl.jpg?s=612x612&w=0&k=20&c=xdbdq43giw0sU82BswMkdRQtiDK-z9BczDeuoOmNNJw=",
  },
  {
    id: 4,
    name: "Mike Brown",
    skill: "Full Stack Developer",
    rating: 4.9,
    image:
      "https://img.freepik.com/free-photo/portrait-blonde-woman-looking-photographer_23-2148348970.jpg?semt=ais_hybrid&w=740&q=80",
  },
];

const TopRated = () => {
  return (
    <section className="py-12 my-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Top Rated Providers
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {providers.map((p) => (
            <div
              key={p.id}
              className="flex items-center bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-all duration-300"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-blue-500"
              />
              <div className="ml-4 flex-1">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-gray-600">{p.skill}</p>
                <p className="text-yellow-500">
                  {"★".repeat(Math.floor(p.rating))} ({p.rating})
                </p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRated;
