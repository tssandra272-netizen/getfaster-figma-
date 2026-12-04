import React from "react";

import ecosystemDevices from "../assets/GetfasterGrocery.svg";
import ourPlatformIcon from "../assets/ourplateform.png";

import storeIcon from "../assets/store.svg";
import customerIcon from "../assets/customer.svg";
import deliveryIcon from "../assets/delivery.svg";
import adminIcon from "../assets/admin.svg";

export default function GroceryEcosystem() {
  const apps = [
    {
      icon: storeIcon,
      title: "Store / Vendor App",
      description:
        "Manage orders, products, and store operations on the go.",
    },
    {
      icon: customerIcon,
      title: "Customer App",
      description:
        "Let customers browse products and order groceries anytime.",
    },
    {
      icon: deliveryIcon,
      title: "Delivery Partner App",
      description:
        "Manage deliveries, track orders, and deliver efficiently.",
    },
    {
      icon: adminIcon,
      title: "Admin Dashboard",
      description:
        "Monitor your entire grocery business from one place.",
    },
  ];

  return (
    <section className="w-full bg-white px-5 py-20 md:px-10">
      <div className="mx-auto max-w-[1200px]">

        {/* HEADING SECTION */}
        <div className="mb-16 flex flex-col items-center text-center">

          {/* OUR PLATFORM BADGE */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E8F5E9] px-5 py-2">
            <img
              src={ourPlatformIcon}
              alt="Our Platform"
              className="h-[18px] w-[18px] object-contain"
            />

            <span className="font-['Manrope'] text-sm font-semibold text-[#238B45]">
              Our Platform
            </span>
          </div>

          {/* MAIN HEADING */}
          <h2 className="
            font-['Barlow']
            text-[32px]
            font-bold
            leading-[1.15]
            text-[#252D27]
            md:text-[42px]
            lg:text-[48px]
          ">
            A Complete
            <br />
            <span className="text-[#168A45]">
              Grocery Delivery Ecosystem
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="
            mx-auto
            mt-4
            max-w-[850px]
            font-['Manrope']
            text-[14px]
            font-normal
            leading-[27px]
            text-[#252D27B2]
            md:text-[18px]
          ">
            Everything you need to run, manage, and grow your grocery
            delivery business — all in one platform.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="
          grid
          grid-cols-1
          items-center
          gap-10
          lg:grid-cols-2
          lg:gap-14
        ">

          {/* LEFT IMAGE */}
          <div className="flex items-center justify-center">
            <img
              src={ecosystemDevices}
              alt="Getfaster grocery delivery ecosystem"
              className="h-auto w-full max-w-[550px] object-contain"
            />
          </div>

          {/* RIGHT APP LIST */}
          <div className="flex flex-col gap-3">

            {apps.map((app, index) => (
              <div
                key={index}
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-white
                  px-3
                  py-2
                  transition-all
                  duration-300
                  hover:bg-[#F8FBF7]
                "
              >

                {/* APP ICON */}
                <div className="
                  flex
                  h-[76px]
                  w-[76px]
                  shrink-0
                  items-center
                  justify-center
                ">
                  <img
                    src={app.icon}
                    alt={app.title}
                    className="
                      h-[68px]
                      w-[68px]
                      object-contain
                    "
                  />
                </div>

                {/* APP DETAILS */}
                <div>
                  <h3 className="
                    mb-1
                    font-['Barlow']
                    text-[18px]
                    font-semibold
                    text-[#252D27]
                  ">
                    {app.title}
                  </h3>

                  <p className="
                    font-['Manrope']
                    text-sm
                    leading-6
                    text-[#666666]
                    md:text-base
                  ">
                    {app.description}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}