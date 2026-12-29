"use client";

import { useEffect, useState } from "react";
import { useData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductCard from "../components/ProductCard";

import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import Lottie from "lottie-react";
import notfound from "../../public/notfound.json";

import AOS from "aos";
import "aos/dist/aos.css";

export default function Products() {
  const {
    data,
    fetchAllProducts,
    search,
    brand,
    category,
    priceRange,
  } = getData();

  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  /* ================= FETCH PRODUCTS ================= */
  useEffect(() => {
    fetchAllProducts();
  }, []);

  /* ================= AOS INIT ================= */
  useEffect(() => {
    AOS.init({ duration: 600, easing: "ease-in-out", once: true });
  }, []);

  /* ================= RESET PAGE WHEN FILTER CHANGES ================= */
  useEffect(() => {
    setPage(1);
  }, [search, brand, category, priceRange]);

  /* ================= FILTER LOGIC ================= */
  const filteredProducts = data
    ?.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    ?.filter(
      (product) =>
        category === "ALL" || category === "All" || product.category === category
    )
    ?.filter(
      (product) =>
        brand === "ALL" || brand === "All" || product.brand === brand
    )
    ?.filter(
      (product) =>
        product.price >= priceRange[0] &&
        product.price <= priceRange[1]
    );

  const totalPages = Math.ceil(filteredProducts?.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;

  const paginatedProducts = filteredProducts?.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  /* ================= PAGINATION UI ================= */
  const renderPagination = () => {
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= page - 1 && i <= page + 1)
      ) {
        pages.push(i);
      }
    }

    return pages.map((p) => (
      <button
        key={p}
        onClick={() => setPage(p)}
        className={`px-4 py-2 rounded-full border ${
          page === p
            ? "bg-red-500 text-white"
            : "hover:bg-white/10"
        }`}
      >
        {p}
      </button>
    ));
  };

  /* ================= RENDER ================= */
  return (
    <div className="relative min-h-screen py-12 px-6 text-white overflow-hidden">
      
      <div className="mb-8" data-aos="fade-down">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-red-200 text-transparent bg-clip-text">
          🛍️ Explore Our Collection
        </h2>
      </div>

      <div className="mb-10" data-aos="fade-up">
        <FilterSection />
      </div>

      {data?.length > 0 ? (
        <>
          {filteredProducts?.length === 0 ? (
            <div className="flex justify-center items-center min-h-[350px]">
              <Lottie animationData={notfound} className="w-80" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {paginatedProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {filteredProducts?.length > 0 && (
            <div className="mt-12 flex justify-center gap-3">
              <button
                onClick={() =>
                  setPage((prev) => Math.max(prev - 1, 1))
                }
                disabled={page === 1}
              >
                <FaAngleLeft />
              </button>

              {renderPagination()}

              <button
                onClick={() =>
                  setPage((prev) =>
                    Math.min(prev + 1, totalPages)
                  )
                }
                disabled={page === totalPages}
              >
                <FaAngleRight />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center justify-center h-[350px]">
          <video
            autoPlay
            loop
            muted
            src="/Loading4.webm"   // move file to public/
            className="w-56"
          />
        </div>
      )}
    </div>
  );
}