import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { format } from "date-fns";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const workshops = [
  {
    id: 1,
    skill: "React.js Basics",
    provider: "John Doe",
    date: new Date("2025-10-30T14:00"),
    price: "$49",
  },
  {
    id: 2,
    skill: "Advanced CSS",
    provider: "Jane Smith",
    date: new Date("2025-11-02T16:00"),
    price: "$59",
  },
  {
    id: 3,
    skill: "Python for Beginners",
    provider: "Ali Khan",
    date: new Date("2025-11-05T11:00"),
    price: "$39",
  },
  {
    id: 4,
    skill: "UI/UX Design Essentials",
    provider: "Sara Lee",
    date: new Date("2025-11-10T10:00"),
    price: "$69",
  },
];

const UpcomingWorkshops = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-16">
      <div className="text-center py-12  from-indigo-600 via-purple-600 to-pink-600">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Upcoming Workshops
        </h2>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto">
          Join our expert-led workshops to boost your skills and creativity.
          Book your spot before it’s gone!
        </p>
      </div>
      <div className="container mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
        >
          {workshops.map((workshop) => (
            <SwiperSlide key={workshop.id}>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 relative group hover:scale-105 transition-transform duration-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 via-sky-400 to-indigo-400 rounded-t-3xl" />
                <h3 className="text-white text-xl font-bold mb-2">
                  {workshop.skill}
                </h3>
                <p className="text-white/80 mb-1">
                  Provider:{" "}
                  <span className="font-semibold">{workshop.provider}</span>
                </p>
                <p className="text-white/80 mb-1">
                  Date:{" "}
                  <span className="font-semibold">
                    {format(workshop.date, "PPP, p")}
                  </span>
                </p>
                <p className="text-white/80 mb-4">
                  Price: <span className="font-semibold">{workshop.price}</span>
                </p>

                <button className="w-full bg-white text-indigo-600 font-bold py-2 rounded-xl shadow-lg hover:scale-105 transition-all duration-300">
                  Book Now
                </button>

                <span className="absolute top-4 right-4 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {Math.max(
                    0,
                    Math.floor(
                      (workshop.date.getTime() - Date.now()) /
                        (1000 * 60 * 60 * 24)
                    )
                  )}{" "}
                  days left
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default UpcomingWorkshops;
