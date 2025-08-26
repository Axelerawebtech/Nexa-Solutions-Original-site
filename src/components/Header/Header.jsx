
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    image: "/slider-img-3.jpg",
    title: "Customer-Focused Approach",
    text: "Success in SEO is not about being first. It’s about being better.",
  },
  {
    id: 2,
    image: "/slider-img-6.jpg",
    title: " Importance of creativity ",
    text: " Design creates culture. Culture shapes values. Values determine the future.",
  },
  {
    id: 3,
    image: "/slider-img-5.jpg",
    title: " Power of connection",
    text: "Social media is the ultimate equalizer.  It gives a voice and a platform to anyone willing to engage",
  },
  
];

const Slider = () => {
  return (
    <section className="w-full max-w-7xl  mx-auto px-4 py-40">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: true }}
        className="rounded-lg overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[400px] md:h-[500px] cursor-pointer">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover "
              />
              <div className="absolute inset-0  flex flex-col justify-center items-center text-white text-center p-6">
                <h2 className="text-2xl md:text-4xl font-bold">{slide.title}</h2>
                <p className="text-lg md:text-xl mt-2">{slide.text}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slider;
