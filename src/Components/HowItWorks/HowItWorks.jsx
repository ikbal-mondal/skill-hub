import React from "react";
import {
  Code,
  LayoutDashboard,
  ShieldCheck,
  Zap,
  Database,
} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "User Interface & Experience",
      description:
        "The entire website is built using React.js and Tailwind CSS with DaisyUI components for fast, responsive, and elegant UI design.",
      icon: <LayoutDashboard className="w-10 h-10 text-blue-600" />,
    },
    {
      id: 2,
      title: "Navigation & Routing",
      description:
        "React Router manages seamless page navigation with protected routes for authenticated users.",
      icon: <Zap className="w-10 h-10 text-yellow-500" />,
    },
    {
      id: 3,
      title: "Authentication System",
      description:
        "Firebase Authentication powers user login, registration, and session handling — ensuring secure access to private content.",
      icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
    },
    {
      id: 4,
      title: "Dynamic Data & State",
      description:
        "React Hooks and Context API handle dynamic data updates, allowing real-time user interactions and personalized content.",
      icon: <Database className="w-10 h-10 text-purple-600" />,
    },
  ];

  const techStack = [
    {
      name: "React.js",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s",
    },
    {
      name: "Tailwind CSS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/2560px-Tailwind_CSS_Logo.svg.png",
    },
    {
      name: "DaisyUI",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZvOgtTYVL_w8kND07LcUN6LRUdS54THScfA&s",
    },
    { name: "React Router", logo: "https://reactrouter.com/favicon-light.png" },
    {
      name: "Firebase",
      logo: "https://firebase.google.com/static/images/brand-guidelines/logo-vertical.png",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn how our platform operates behind the scenes — from modern UI
            design to secure authentication and fast routing.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white shadow-lg rounded-2xl p-6 text-center hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="my-16 text-center">
          <h3 className="text-2xl font-semibold mb-6">Technology Stack</h3>
          <p className="text-gray-600 mb-10">
            Our website is built with cutting-edge technologies to ensure
            performance, scalability, and modern design.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-10">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-white border border-gray-100 shadow-md hover:shadow-lg transition-all rounded-xl p-4 w-32"
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="w-12 h-12 mb-2 object-contain"
                />
                <span className="text-sm font-medium text-gray-700">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-600 text-white rounded-2xl p-10 text-center mt-12 shadow-lg">
          <h3 className="text-2xl font-bold mb-3">Full Project Overview</h3>
          <p className="max-w-2xl mx-auto mb-6">
            Our platform integrates React’s dynamic frontend, Firebase’s secure
            authentication, and Tailwind’s utility-first styling. Together, they
            create a seamless, fast, and user-friendly experience for every
            visitor.
          </p>
          <button className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all">
            View Live Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
