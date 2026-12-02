import { ArrowUpRight } from "lucide-react";
import logo from "../assets/Getfaster logo.png";

export default function Navbar() {
  return (
    <nav className="absolute top-[32px] left-1/2 -translate-x-1/2 z-50
      w-[calc(100%-40px)] max-w-[1200px] h-[42px]
      flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-1 shrink-0">

        <img
          src={logo}
          alt="Getfaster Logo"
          className="w-[30px] h-[30px] object-contain"
        />

        <h2 className="text-[20px] font-extrabold text-[#252D27]">
          Getfaster
        </h2>

      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-[30px] text-[14px] font-normal text-[#555B56]">

        <a href="#" className="hover:text-[#168B4A] transition">
          Platform
        </a>

        <a href="#" className="hover:text-[#168B4A] transition">
          Features
        </a>

        <a href="#" className="hover:text-[#168B4A] transition">
          Solutions
        </a>

        <a href="#" className="hover:text-[#168B4A] transition">
          Contact
        </a>

      </div>

      {/* Navbar Buttons */}
      <div className="flex items-center gap-[8px] shrink-0">

        {/* Login Button */}
        <button className="flex items-center gap-[7px] h-[32px] px-[8px]
          rounded-full border border-[#252D27]
          text-[11px] text-[#252D27] bg-[#FDFCF8]
          hover:bg-[#EAF1E7] transition">

          <span className="w-[23px] h-[23px] rounded-full bg-[#252D27]
            flex items-center justify-center text-white">

            <ArrowUpRight size={14} />

          </span>

          Login

        </button>

        {/* Book a Demo Button */}
        <button className="flex items-center gap-[7px] h-[32px] px-[9px]
          rounded-full bg-[#252D27] text-[#FDFCF8]
          text-[11px] hover:bg-[#3C7044] transition">

          <span className="w-[23px] h-[23px] rounded-full bg-[#F5C51B]
            flex items-center justify-center text-[#252D27]">

            <ArrowUpRight size={14} />

          </span>

          Book a Demo

        </button>

      </div>

    </nav>
  );
}