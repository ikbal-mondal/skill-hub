# Skilled Hub – A Local Skill Exchange Platform

## Project Purpose

**Skilled Hub** is an interactive platform that allows individuals to offer, learn, and trade skills within their local area. From guitar lessons to language exchange, coding help, or yoga training, users can browse listings, rate experiences, and connect with local skill providers.

**Live Demo:** [Skilled Hub](https://skilled-hub-c7b09.web.app/)

---

## User Interface & Experience

- Entire website built using **React.js** and **Tailwind CSS** with **DaisyUI** components.
- Modern, minimalist design focused on clarity and approachability.
- Smooth animations using **AOS**, **Framer Motion**, or **Swiper.js**.
- Fully responsive across mobile, tablet, and desktop screens.

---

## Navigation & Routing

- **React Router** manages seamless navigation.
- Persistent Navbar and Footer without crashes.
- Protected routes ensure that certain pages (e.g., Skill Details) are accessible only when logged in.

---

## Authentication System

- Powered by **Firebase Authentication**.
- Supports login, signup, Google social login, and secure session handling.
- Password validation implemented (Uppercase, lowercase, min 6 characters).
- Functional **Forgot Password** feature with email redirect.

---

## Dynamic Data & State

- **React Hooks** and **Context API** handle dynamic data updates.
- Real-time user interactions for profile updates, skill listings, and bookings.

---

## Technology Stack

- **React.js** – Frontend library for building interactive UI.
- **Tailwind CSS** – Utility-first CSS framework for fast styling.
- **DaisyUI** – Component library for elegant and responsive UI.
- **React Router** – Client-side routing and protected routes.
- **Firebase** – Authentication and user management.
- **Additional NPM Packages:**
  - **react-hot-toast** – Notifications for success/error messages.
  - **Swiper.js** – Hero slider and carousel components.
  - **AOS / Animate.css / React-Spring** – Smooth animations.

---

## Key Features

- **Home Page**: Hero slider, popular skills, top-rated providers, how it works, and an extra section.
- **Skill Listings**: JSON-based skill objects with images, pricing, ratings, and categories.
- **Skill Details Page**: Protected route showing all skill info with a “Book Session” form.
- **Authentication**: Login, Signup, Google login, password toggle, and forgot password.
- **User Profile**: View and update user name, email, and avatar.
- **Extra Section**: Additional homepage section relevant to the platform.
- **SPA Behavior**: No page reload errors across routes.

---

## Layout Structure

1. **Navbar**

   - Logo, Home, My Profile
   - User avatar with displayName on hover
   - Login & Signup when logged out
   - Logout when logged in

2. **Footer**

   - Contact info, social links, privacy policy

3. **Main Section**
   - Route-based content loading
   - Persistent Navbar and Footer
