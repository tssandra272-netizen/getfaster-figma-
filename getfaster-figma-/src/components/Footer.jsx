import React from "react";

import outerRect from "../assets/recta2.svg";
import greenRect from "../assets/rect2.svg";
import groceryImage from "../assets/freshgrocery.png";
import getfasterIcon from "../assets/Getfaster logo.png";

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#F3F3F3] font-['Barlow',sans-serif] text-white">

      {/* CTA BANNER */}
      <section className="relative z-10 mx-auto w-full max-w-[1208px]">

        <div className="
          relative
          flex
          h-[375px]
          items-center
          overflow-visible
          max-lg:h-[320px]
          max-md:h-[490px]
          max-md:items-start
        ">

          {/* OUTER SVG */}
          <img
            src={outerRect}
            alt=""
            aria-hidden="true"
            className="
              absolute
              left-1/2
              top-[19px]
              z-0
              h-[337px]
              w-[1208px]
              -translate-x-1/2
              object-fill
              max-lg:top-[15px]
              max-lg:h-[290px]
              max-lg:w-full
              max-md:top-[10px]
              max-md:h-[470px]
              max-md:w-full
            "
          />

          {/* GREEN SVG - POSITION ADJUSTED */}
          <img
            src={greenRect}
            alt=""
            aria-hidden="true"
            className="
              absolute
              left-1/2
              top-0
              z-[1]
              h-[374.5px]
              w-full
              max-w-[1200px]
              -translate-x-1/2
              object-fill
              max-lg:h-[305px]
              max-lg:w-[calc(100%-16px)]
              max-md:top-[10px]
              max-md:h-[470px]
              max-md:w-[calc(100%-8px)]
            "
          />

          {/* LEFT CONTENT */}
          <div className="
            relative
            z-[3]
            w-[650px]
            max-w-[60%]
            pl-[68px]
            max-lg:w-[58%]
            max-lg:max-w-[58%]
            max-lg:pl-[40px]
            max-md:w-full
            max-md:max-w-full
            max-md:px-5
            max-md:pt-[30px]
          ">

            <h2 className="
              mb-3
              whitespace-normal
              text-[42px]
              font-bold
              leading-[1.12]
              tracking-normal
              text-white
              max-lg:text-[30px]
              max-md:text-[25px]
              max-md:leading-[1.2]
            ">
              Ready to Launch Your
              <br />
              <span className="whitespace-nowrap text-[#F5E94A] max-md:whitespace-normal">
                Grocery Delivery Business?
              </span>
            </h2>

            <p className="
              mb-5
              text-[14px]
              font-normal
              leading-relaxed
              text-[#D5E8D7]
              max-lg:text-[13px]
              max-md:max-w-[300px]
              max-md:text-[12px]
            ">
              Start managing orders, inventory, and deliveries
              smarter with Getfaster.
            </p>

            {/* BUTTONS */}
            <div className="flex items-center gap-[10px] max-md:gap-[6px]">

              <a
                href="#demo"
                className="
                  inline-flex
                  h-[44px]
                  shrink-0
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-white
                  py-1
                  pl-[5px]
                  pr-3
                  text-[12px]
                  font-medium
                  text-[#202D27]
                  no-underline
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  max-md:h-[38px]
                  max-md:gap-1
                  max-md:pr-2
                  max-md:text-[10px]
                "
              >
                <span className="
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#F5DC36]
                  text-xl
                  text-[#202D27]
                  max-md:h-7
                  max-md:w-7
                ">
                  ↗
                </span>
                Book a Free Demo
              </a>

              <a
                href="#platform"
                className="
                  inline-flex
                  h-[44px]
                  shrink-0
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-white
                  py-1
                  pl-[5px]
                  pr-3
                  text-[12px]
                  font-medium
                  text-white
                  no-underline
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  max-md:h-[38px]
                  max-md:gap-1
                  max-md:pr-2
                  max-md:text-[10px]
                "
              >
                <span className="
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-xl
                  text-[#168A45]
                  max-md:h-7
                  max-md:w-7
                ">
                  ↗
                </span>
                Explore Platform
              </a>

            </div>
          </div>

          {/* RIGHT GROCERY IMAGE */}
          <img
            src={groceryImage}
            alt="Fresh groceries and Getfaster mobile application"
            className="
              pointer-events-none
              absolute
              right-0
              top-[-55px]
              z-[4]
              h-[437px]
              w-[578px]
              object-contain
              max-lg:right-0
              max-lg:top-[-10px]
              max-lg:h-auto
              max-lg:w-[48%]
              max-md:right-0
              max-md:top-[190px]
              max-md:h-auto
              max-md:w-full
            "
          />

        </div>
      </section>

      {/* DARK FOOTER */}
      <section className="
        relative
        z-0
        -mt-[148px]
        w-full
        bg-[#202D27]
        pt-[225px]
        pb-[25px]
        max-lg:-mt-[120px]
        max-lg:pt-[190px]
        max-md:mt-0
        max-md:pt-[35px]
      ">

        <div className="
          mx-auto
          grid
          max-w-[1200px]
          grid-cols-[2.4fr_0.8fr_0.9fr_0.7fr]
          gap-[35px]
          px-[15px]
          max-lg:grid-cols-[1.5fr_1fr_1fr]
          max-lg:gap-[30px]
          max-md:grid-cols-2
          max-md:gap-x-5
          max-md:gap-y-[30px]
          max-md:px-5
        ">

          {/* BRAND */}
          <div className="max-w-[350px] max-lg:col-span-3 max-md:col-span-2">

            <div className="mb-3 flex items-center gap-[7px]">
              <img
                src={getfasterIcon}
                alt="Getfaster logo"
                className="h-[42px] w-[49px] object-contain"
              />

              <span className="text-[35px] font-bold leading-none text-[#168A45] max-md:text-[30px]">
                Getfaster
              </span>
            </div>

            <p className="m-0 max-w-[330px] text-[14px] font-normal leading-[1.5] text-[#AAB5AF] max-md:text-[13px]">
              Getfaster helps grocery businesses manage orders,
              inventory, customers, and deliveries through one
              powerful platform.
            </p>
          </div>

          {/* PLATFORM */}
          <div className="flex flex-col gap-[10px]">
            <h4 className="mb-[3px] text-[16px] font-semibold text-white max-md:text-[15px]">
              Platform
            </h4>
            {[
              ["Platform Overview", "#overview"],
              ["How It Works", "#how-it-works"],
              ["Solutions", "#solutions"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-[14px] text-[#AAB5AF] no-underline transition-colors hover:text-[#168A45] max-md:text-[13px]">
                {label}
              </a>
            ))}
          </div>

          {/* FEATURES */}
          <div className="flex flex-col gap-[10px]">
            <h4 className="mb-[3px] text-[16px] font-semibold text-white max-md:text-[15px]">
              Features
            </h4>
            {[
              ["Online Ordering", "#ordering"],
              ["Inventory Control", "#inventory"],
              ["Fast Delivery", "#delivery"],
              ["Customer Management", "#customers"],
              ["Business Insights", "#insights"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-[14px] text-[#AAB5AF] no-underline transition-colors hover:text-[#168A45] max-md:text-[13px]">
                {label}
              </a>
            ))}
          </div>

          {/* COMPANY */}
          <div className="flex flex-col gap-[10px]">
            <h4 className="mb-[3px] text-[16px] font-semibold text-white max-md:text-[15px]">
              Company
            </h4>
            {[
              ["Blog", "#blog"],
              ["Contact", "#contact"],
              ["FAQs", "#faqs"],
              ["Request a Demo", "#demo"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-[14px] text-[#AAB5AF] no-underline transition-colors hover:text-[#168A45] max-md:text-[13px]">
                {label}
              </a>
            ))}
          </div>

        </div>

        {/* COPYRIGHT AND CONTACT */}
        <div className="
          mx-auto
          mt-[35px]
          flex
          max-w-[1200px]
          items-center
          justify-between
          gap-5
          px-[15px]
          max-lg:flex-wrap
          max-md:flex-col
          max-md:items-start
          max-md:gap-5
          max-md:px-5
        ">

          <p className="m-0 text-[12px] text-[#AAB5AF]">
            © 2026 Getfaster. All rights reserved.
            <a href="#privacy" className="ml-[5px] text-[#AAB5AF] no-underline hover:text-white">
              Privacy Policy
            </a>
            <span> | </span>
            <a href="#terms" className="text-[#AAB5AF] no-underline hover:text-white">
              Terms & Conditions
            </a>
          </p>

          <div className="
            flex
            min-w-[400px]
            items-center
            justify-end
            gap-5
            border-t
            border-[#168A45]
            pt-3
            max-md:min-w-0
            max-md:w-full
            max-md:flex-col
            max-md:items-start
            max-md:gap-3
          ">

            <a href="tel:+918360139952" className="whitespace-nowrap text-[14px] text-white no-underline">
              <span className="mr-[5px]">📱</span>
              +91 83601 39952
            </a>

            <a href="mailto:info@lilacinfotech.com" className="whitespace-nowrap text-[14px] text-white no-underline">
              <span className="mr-[5px]">✉️</span>
              info@lilacinfotech.com
            </a>

          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;