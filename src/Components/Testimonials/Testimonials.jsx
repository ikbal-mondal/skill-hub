import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonialsData = [
  {
    id: 1,
    name: "James Allen",
    position: "React Developer",
    image:
      "https://img.freepik.com/free-photo/young-bearded-student-guy-red-polo-shirt-with-backpack-holding-notebooks-looking-confused-surprised-standing_141793-99009.jpg?semt=ais_hybrid&w=740&q=80",
    message:
      "This platform helped me build my career from scratch! The mentors are amazing and always available for guidance.",
  },
  {
    id: 2,
    name: "Sophia Turner",
    position: "UI/UX Designer",
    image:
      "https://img.freepik.com/premium-photo/young-student-brazilian-man-isolated-purple-background-celebrating-victory_1368-370632.jpg?w=360",
    message:
      "Beautifully structured lessons and excellent community support. Loved every bit of my learning journey!",
  },
  {
    id: 3,
    name: "Michael Lee",
    position: "SEO Specialist",
    image:
      "https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000",
    message:
      "Practical learning and real-world examples helped me understand concepts faster than traditional courses.",
  },
  {
    id: 4,
    name: "Emily Clark",
    position: "Content Writer",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFsMSnqTTo-4wfX1n3ErmwfOpTuGYFSoMbNQ&s",
    message:
      "A life-changing experience! The courses are interactive and instructors are industry experts.",
  },
  {
    id: 5,
    name: "David Kim",
    position: "Full Stack Developer",
    image:
      "https://img.freepik.com/premium-photo/young-handsome-caucasian-man-isolated-white-bakcground-holding-bulb-icon-pointing-it_1368-341077.jpg",
    message:
      "Hands down the best online learning platform I’ve used. Projects and assignments boosted my confidence a lot.",
  },
  {
    id: 6,
    name: "Linda Rose",
    position: "Marketing Manager",
    image:
      "https://www.shutterstock.com/shutterstock/videos/3487968435/thumb/1.jpg?ip=x480",
    message:
      "This platform gave me the right push in my career. I can now apply what I learned directly in my job.",
  },
  {
    id: 7,
    name: "John Smith",
    position: "Freelance Developer",
    image:
      "https://www.shutterstock.com/image-photo/cheerful-arabian-indian-young-man-260nw-2183402233.jpg",
    message:
      "Fantastic platform with an easy interface and top-rated instructors. Definitely worth every penny!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Student’s Testimonials</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {testimonialsData.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 mx-2 h-full flex flex-col items-center text-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-blue-500 mb-4"
                />
                <p className="text-gray-600 italic mb-4">“{t.message}”</p>
                <h4 className="text-lg font-semibold text-blue-700">
                  {t.name}
                </h4>
                <p className="text-gray-500 text-sm">{t.position}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
