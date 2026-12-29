"use client";

import { useEffect, useState } from "react";
import { useData } from "../context/DataContext";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { AiOutlineEye } from "react-icons/ai";

export default function Carousel() {
  const { data, fetchAllProducts } = useData();
  const { addToCart } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */
  useEffect(() => {
    if (!data || data.length === 0) {
      fetchAllProducts().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  /* ================= ARROWS ================= */
  const SamplePrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute top-1/2 left-6 -translate-y-1/2 z-20 cursor-pointer hidden sm:block"
    >
      <AiOutlineArrowLeft className="text-white bg-red-500 rounded-full p-3 text-3xl" />
    </div>
  );

  const SampleNextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute top-1/2 right-6 -translate-y-1/2 z-20 cursor-pointer hidden sm:block"
    >
      <AiOutlineArrowRight className="text-white bg-red-500 rounded-full p-3 text-3xl" />
    </div>
  );

  /* ================= SETTINGS ================= */
  const settings = {
    dots: true,
    autoplay: true,
    autoplaySpeed: 4500,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <div className="relative w-full py-16">

      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-red-400">
          ✨ Featured Products
        </h2>

        <span
          onClick={() => router.push("/products")}
          className="cursor-pointer underline hover:text-red-400"
        >
          View All
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-8">
        {loading ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <video
              autoPlay
              loop
              muted
              src="/Loading4.webm"   // ✅ public folder
              className="w-48"
            />
          </div>
        ) : (
          <Slider {...settings}>
            {data?.map((item) => (
              <div key={item.id}>
                <div className="grid lg:grid-cols-2 gap-10 p-10 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10">

                  {/* IMAGE */}
                  <div className="flex justify-center">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-80 object-contain"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="space-y-4 text-white">

                    <h1
                      className="text-4xl font-bold cursor-pointer hover:text-red-400"
                      onClick={() =>
                        router.push(`/products/${item.id}`)
                      }
                    >
                      {item.title}
                    </h1>

                    <p className="text-gray-300">
                      {item.description}
                    </p>

                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>

                    <p className="text-3xl font-bold text-red-400">
                      ₹{item.price}
                    </p>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => addToCart(item)}
                        className="bg-red-500 px-6 py-2 rounded-full flex items-center gap-2"
                      >
                        <FaShoppingCart /> Add to Cart
                      </button>

                      <button
                        onClick={() =>
                          router.push(`/products/${item.id}`)
                        }
                        className="bg-white/10 px-6 py-2 rounded-full flex items-center gap-2"
                      >
                        <AiOutlineEye /> View Product
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </Slider>
        )}
      </div>
    </div>
  );
}