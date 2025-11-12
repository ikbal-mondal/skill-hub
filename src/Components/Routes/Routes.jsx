import { createBrowserRouter } from "react-router";
import MainLayout from "../../Layout/MainLayout";
import Home from "../../Pages/Home/Home";
import MyProfile from "../../Pages/MyProfile/MyProfile";
import Signup from "../../Pages/Signup/Signup";
import Login from "../../Pages/Login/Login";
import AllCourses from "../../Pages/AllCourses/AllCourses";
import SkillDetails from "../../Pages/SkillDetails/SkillDetails";
import PrivateRoute from "./PrivateRoute";
import ForgotPassword from "../../Pages/ForgotPassword/ForgotPassword";
import ErrorPage from "../../Pages/ErrorPage/ErrorPage";
import SkillAssessment from "../../Pages/SkillAssessment/SkillAssessment";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,

    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "/signup",
        element: <Signup></Signup>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/all-courses",
        element: <AllCourses></AllCourses>,
      },
      {
        path: "/skill-assessment",
        element: <SkillAssessment></SkillAssessment>,
      },
      {
        path: "/skill-details/:id",
        loader: () => fetch("../skillsData.json"),
        element: (
          <PrivateRoute>
            <SkillDetails></SkillDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
      {
        path: "*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);

export default router;
