import heroBanner from "../assets/background.png";
import grocery1 from "../assets/food2.png";
import grocery2 from "../assets/food.png";

import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[700px] overflow-hidden bg-[#F8FAF4] border-b border-[#E0E9D580]">

      {/* Background Image */}
      <img
        src={heroBanner}
        alt="Background"
        className="absolute inset-0 w-full h-full object-fill"
      />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center pt-[144px] px-4">

        {/* Main Heading */}
        <div className="w-full max-w-[794px] flex flex-col items-center">

          {/* First Row */}
          <div className="flex items-center justify-center gap-4">

            <h1 className="text-[52px] font-bold text-[#252D27] leading-none whitespace-nowrap">
              Launch Your
            </h1>

            <img
              src={grocery1}
              alt="Fresh vegetables"
              className="w-[165px] h-[48px] rounded-full object-cover"
            />

          </div>

          {/* Second Row */}
          <div className="flex items-center justify-center gap-3 mt-1">

            <img
              src={grocery2}
              alt="Grocery products"
              className="w-[210px] h-[48px] rounded-full object-cover"
            />

            <h1 className="text-[52px] font-bold text-[#252D27] leading-none whitespace-nowrap">
              Own Quick
            </h1>

          </div>

          {/* Third Row */}
          <h2
            className="mt-1 text-[52px] text-[#168B4A] italic leading-tight whitespace-nowrap"
            style={{ fontFamily: "cursive" }}
          >
            Commerce Business
          </h2>

        </div>

        {/* Description */}
        <p className="w-full max-w-[727px] mt-5 text-center font-normal text-[18px] leading-[27px] text-[#252D27B2]">
          A powerful platform to manage grocery orders, inventory,
          customers, and deliveries — everything your business needs
          to grow, all in one place.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-2 mt-5">

          {/* Book a Free Demo */}
          <button className="w-[169px] h-[44px] rounded-full bg-[#252D27] flex items-center gap-2 px-2 hover:bg-[#3C7044] transition">

            <span className="w-[27px] h-[27px] rounded-full bg-[#F5C51B] flex items-center justify-center shrink-0">
              <ArrowUpRight size={16} color="#252D27" />
            </span>

            <span
              className="text-[13px] font-normal text-[#FDFCF8] whitespace-nowrap"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Book a Free Demo
            </span>

          </button>

          {/* Explore Platform */}
          <button className="w-[169px] h-[44px] rounded-full border-[0.84px] border-[#252D27] bg-[#FDFCF8] flex items-center gap-2 px-2 hover:bg-[#252D27] hover:text-white transition">

            <span className="w-[27px] h-[27px] rounded-full bg-[#252D27] text-white flex items-center justify-center shrink-0">
              <ArrowUpRight size={16} />
            </span>

            <span
              className="text-[13px] font-normal text-[#252D27] whitespace-nowrap"
              style={{ fontFamily: "Barlow, sans-serif" }}
            >
              Explore Platform
            </span>

          </button>

        </div>

      </div>

    </section>
  );
}