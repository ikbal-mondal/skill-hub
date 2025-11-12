import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-red-500 text-white font-medium rounded-lg shadow hover:bg-red-600 transition"
        >
          Go Back Home
        </Link>
      </div>

      <div className="mt-10">
        <img
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
          alt="404 illustration"
          className="w-80 md:w-96 mx-auto"
        />
      </div>
    </div>
  );
};

export default ErrorPage;
