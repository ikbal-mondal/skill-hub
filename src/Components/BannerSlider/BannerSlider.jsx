import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "We Provide Best",
    highlight: "Marketing Service",
    description:
      "We help businesses grow with our professional marketing strategies and creative solutions.",
    button: "Learn More",
    image:
      "https://www.cloudblue.com/wp-content/uploads/2024/06/what-is-a-digital-service-provider-dsp.png",
    bgColor: "bg-gradient-to-r from-indigo-600 to-purple-600",
  },
  {
    id: 2,
    title: "Trending",
    highlight: "Tech Skills",
    description:
      "Upgrade your career with in-demand tech skills like React.js, UI/UX Design, and Digital Marketing — all taught by industry professionals.",
    button: "Explore Skills",
    image:
      "https://www.karmickinstitute.com/wp-content/uploads/2020/09/Top-In-Demand-Tech-Skills-That-Will-Get-You-Hired.jpg",
    bgColor: "bg-gradient-to-r from-blue-500 to-indigo-600",
  },

  {
    id: 3,
    title: "Boost Your",
    highlight: "Digital Presence",
    description:
      "From social media to SEO, our marketing services take your business to the next level.",
    button: "Explore Services",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80",
    bgColor: "bg-gradient-to-r from-green-400 to-teal-500",
  },
];

const BannerSlider = () => {
  return (
    <div className="w-full  ">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative w-full h-[70vh] sm:h-[80vh]  overflow-hidden  lg:gap-24 flex flex-col md:flex-row items-center justify-between ${slide.bgColor} text-white`}
            >
              {/* Left Text */}
              <div className="flex-1 px-6 sm:px-12 lg:px-16 flex flex-col justify-center h-full">
                <h3 className="text-lg sm:text-xl font-medium mb-2 opacity-80">
                  {slide.title}
                </h3>
                <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-snug">
                  {slide.highlight}
                </h2>
                <p className="mb-6 max-w-md opacity-90">{slide.description}</p>
                <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:shadow-xl transition-all w-fit">
                  {slide.button}
                </button>
              </div>

              <div className="flex-1  relative h-full w-full md:w-auto">
                <div className="absolute p-8 right-0 top-1/2 transform -translate-y-1/2 md:-translate-x-1/4">
                  <div className=" rounded-bl-4xl  rounded-tr-4xl  overflow-hidden shadow-2xl border-4 border-white">
                    <img
                      src={slide.image}
                      alt={slide.highlight}
                      className="w-full  h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
