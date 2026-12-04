import React from "react";
import { Play, ArrowUpRight, Zap } from "lucide-react";

// Downloaded icons
import fasterIcon from "../assets/faster.png";
import controlIcon from "../assets/control.png";
import deliveryIcon from "../assets/delivery.png";
import growthIcon from "../assets/growth.png";

export default function WhyGetfaster() {
  const features = [
    {
      icon: fasterIcon,
      title: "Faster Order Processing",
      description: "Manage incoming orders smoothly and reduce delays.",
    },
    {
      icon: controlIcon,
      title: "Complete Business Control",
      description:
        "Manage products, inventory, and orders from one dashboard.",
    },
    {
      icon: deliveryIcon,
      title: "Seamless Delivery Operations",
      description:
        "Coordinate delivery partners and track every order.",
    },
    {
      icon: growthIcon,
      title: "Scalable Business Growth",
      description:
        "Expand your operations and serve more customers effortlessly.",
    },
  ];

  return (
    <section className="w-full bg-[#F5F8F2] py-16 px-4 sm:px-6 lg:px-8 font-['Manrope'] text-[#252D27]">
      <div className="max-w-[1200px] mx-auto">

        {/* Heading Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1.5 mb-4 shadow-sm border border-gray-100">
              <div className="bg-[#F5C518] rounded-full p-1">
                <Zap className="w-3 h-3 text-white fill-white" />
              </div>

              <span className="text-[12px] font-semibold">
                Why Getfaster
              </span>
            </div>

            <h2 className="font-['Barlow'] font-bold text-[40px] md:text-[50px] leading-[1.05] max-w-[500px]">
              Everything Your Business <br className="hidden sm:block" />
              Needs to <span className="text-[#168A45]">Grow Faster</span>
            </h2>
          </div>

          {/* Right Content */}
          <div className="flex flex-col items-start lg:items-end gap-5 max-w-[450px]">

            <p className="text-[15px] leading-[1.6] text-[#252D27]/70 lg:text-right">
              Simplify operations, improve delivery efficiency, and create
              a better shopping experience with one powerful platform.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3">

              <button className="flex items-center gap-3 bg-[#1C1C1C] text-white rounded-full pl-1.5 pr-5 py-1.5 hover:bg-black transition-colors">
                <div className="bg-[#F5C518] rounded-full p-2">
                  <Play className="w-4 h-4 text-[#1C1C1C] fill-[#1C1C1C]" />
                </div>

                <span className="text-[14px] font-semibold">
                  Book a Free Demo
                </span>
              </button>

              <button className="flex items-center gap-3 bg-transparent border border-gray-300 text-[#252D27] rounded-full pl-1.5 pr-5 py-1.5 hover:bg-gray-50 transition-colors">
                <div className="bg-[#1C1C1C] rounded-full p-2">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>

                <span className="text-[14px] font-semibold">
                  Explore Platform
                </span>
              </button>

            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF7EB] flex items-center justify-center mb-5">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-6 h-6 object-contain"
                />
              </div>

              <h3 className="font-bold text-[15px] text-[#252D27] mb-2 leading-tight">
                {feature.title}
              </h3>

              <p className="text-[13px] leading-[1.5] text-[#252D27]/60">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}