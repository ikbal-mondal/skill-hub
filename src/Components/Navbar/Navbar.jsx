import { useContext, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/all-courses", label: "All Courses" },
    { path: "/skill-assessment", label: "Skill Assessments / Quizzes" },
    { path: "/my-profile", label: "My Profile" },
  ];

  const handleSingOutUser = () => {
    signOutUser()
      .then(() => {
        toast.success("Log Out Success");
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.code);
      });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-indigo-600 flex items-center gap-2"
          >
            <img
              className=" w-[200px] h-full"
              src="https://i.ibb.co/rK4SR6vN/Skill-Hub-logo.webp"
              alt=""
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={({ isActive }) =>
                  `px-3 py-2  text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? " border-b-3 border-indigo-500 text-indigo-700"
                      : "text-gray-700 hover:text-indigo-600 "
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {user ? (
              <div className="flex items-center space-x-3">
                <div className="relative group">
                  <img
                    src={
                      user.photoURL ||
                      "https://i.ibb.co/2d3g1Hk/default-avatar.png"
                    }
                    alt="avatar"
                    className="w-9 h-9 rounded-full border border-indigo-400 cursor-pointer"
                  />
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-white text-gray-700 text-sm px-3 py-1 rounded-md shadow-md">
                    {user.displayName || "Please Update Your Profile"}
                  </div>
                </div>
                <button
                  onClick={handleSingOutUser}
                  className="text-sm font-medium btn btn-outline btn-error text-red px-3 py-1.5 rounded-md hover:bg-red-600 hover:text-white"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-gray-700 btn btn-outline hover:bg-indigo-200 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-3 py-1.5  text-sm font-medium btn btn-outline  hover:text-indigo-600 rounded-md hover:bg-indigo-200"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? "bg-indigo-100 border-l-4 border-indigo-500 text-indigo-700"
                      : "text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {user ? (
              <>
                <div className="flex items-center gap-3 px-3">
                  <img
                    src={
                      user.photoURL ||
                      "https://i.ibb.co/2d3g1Hk/default-avatar.png"
                    }
                    alt="avatar"
                    className="w-9 h-9 rounded-full border border-indigo-400"
                  />
                  <span className="text-gray-700 font-medium">
                    {user.displayName || "User"}
                  </span>
                </div>

                <button
                  onClick={() => {
                    handleSingOutUser(), setIsOpen(false);
                  }}
                  className="w-full cursor-pointer mt-2 px-3 py-2  rounded text-red-700 btn btn-outline btn-error  "
                >
                  Log Out
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center w-full px-3 py-2 rounded-md text-base font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="block text-center w-full px-3 py-2 rounded-md text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
