import React from "react";

import platformVisual from "../assets/Fresh Groceries at Your Doorstep 1.png";
import layoutIcon from "../assets/overview.png";
import greenBackground from "../assets/Rectangle 7.svg";
import howItWorksIcon from "../assets/wrk.png";
import dashboardImage from "../assets/phone.png";

// TOP FEATURE ICONS
import orderingIcon from "../assets/ordering.svg";
import inventoryIcon from "../assets/inventory.png";
import fastDeliveryIcon from "../assets/keyline-icons_moped-fill.png";
import customerIcon from "../assets/mdi_account-group.png";
import insightIcon from "../assets/insights.png";
import manageIcon from "../assets/manage.png";

// POWERFUL FEATURE ICONS
import smartOrderIcon from "../assets/Frame 11(1).png";
import inventoryMgmtIcon from "../assets/Frame 11(3).png";
import deliveryMgmtIcon from "../assets/Frame 11(2).png";
import customerMgmtIcon from "../assets/Frame 11.png";
import trackingIcon from "../assets/Frame 11(5).png";
import reportsIcon from "../assets/Frame 11(4).png";

import {
  Warehouse,
  Bell,
  Home,
  ShoppingBag,
  Package,
  UserCheck,
  TrendingUp,
  Search,
} from "lucide-react";

// ======================================
// TOP FEATURES
// ======================================

const features = [
  {
    icon: orderingIcon,
    title: "Online Ordering",
    description: "Let customers shop groceries anytime.",
  },
  {
    icon: inventoryIcon,
    title: "Inventory Control",
    description: "Keep your stock always in sync.",
  },
  {
    icon: fastDeliveryIcon,
    title: "Fast Delivery",
    description: "Get orders to customers quickly.",
  },
  {
    icon: customerIcon,
    title: "Customer Management",
    description: "Let customers shop groceries anytime.",
  },
  {
    icon: insightIcon,
    title: "Business Insights",
    description: "Track sales, orders, and performance.",
  },
  {
    icon: manageIcon,
    title: "Easy to Manage",
    description: "A simple platform for your team.",
  },
];

// ======================================
// POWERFUL FEATURES
// ======================================

const powerfulFeatures = [
  {
    icon: smartOrderIcon,
    title: "Smart Order Management",
    description: "Manage incoming orders and updates effortlessly.",
  },
  {
    icon: inventoryMgmtIcon,
    title: "Inventory Management",
    description:
      "Monitor stock levels and product availability in real time.",
  },
  {
    icon: deliveryMgmtIcon,
    title: "Delivery Management",
    description: "Assign drivers and manage deliveries seamlessly.",
  },
  {
    icon: customerMgmtIcon,
    title: "Customer Management",
    description: "Manage customer profiles, orders and preferences.",
  },
  {
    icon: trackingIcon,
    title: "Real-Time Tracking",
    description: "Monitor delivery progress and order status.",
  },
  {
    icon: reportsIcon,
    title: "Reports & Analytics",
    description: "Understand sales, revenue and business performance.",
  },
];

// ======================================
// TOP FEATURE CARD
// ======================================

function FeatureCard({ icon, title, description }) {
  return (
    <div
      className="
        min-h-[105px]
        rounded-[12px]
        bg-[#F1F8EB]
        p-[14px]
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      <div
        className="
          mb-2
          flex
          h-[30px]
          w-[30px]
          items-center
          justify-center
          rounded-[9px]
          bg-[#DDF0D8]
        "
      >
        <img
          src={icon}
          alt={title}
          className="h-[19px] w-[19px] object-contain"
        />
      </div>

      <h3
        className="
          text-[14px]
          font-bold
          leading-tight
          text-[#252D27]
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-1
          text-[11px]
          leading-[15px]
          text-[#252D27B2]
        "
      >
        {description}
      </p>
    </div>
  );
}

// ======================================
// POWERFUL FEATURE CARD
// ======================================

function PowerfulFeatureCard({ icon, title, description }) {
  return (
    <div
      className="
        flex
        items-start
        gap-[13px]
        border-b
        border-white/15
        py-[15px]
      "
    >
      <div
        className="
          flex
          h-[36px]
          w-[36px]
          shrink-0
          items-center
          justify-center
          rounded-[11px]
          bg-white
        "
      >
        <img
          src={icon}
          alt={title}
          className="h-[21px] w-[21px] object-contain"
        />
      </div>

      <div>
        <h3
          className="
            text-[15px]
            font-bold
            leading-[20px]
            text-white
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-[2px]
            text-[11px]
            leading-[16px]
            text-white/75
          "
        >
          {description}
        </p>
      </div>
    </div>
  );
}

// ======================================
// MAIN COMPONENT
// ======================================

export default function PlatformOverview() {
  return (
    <main
      className="
        relative
        w-full
        overflow-hidden
        bg-white
        font-['Barlow',sans-serif]
      "
    >
      {/* =================================
          1. PLATFORM OVERVIEW SECTION
      ================================= */}

      <section
        className="
          relative
          mx-auto
          w-full
          max-w-[1200px]
          px-5
          pt-[30px]
          sm:px-8
          lg:px-0
        "
      >
        {/* PLATFORM OVERVIEW HEADER */}

        <div className="relative z-10 mb-[22px]">
          {/* ICON + PLATFORM OVERVIEW */}

          <div className="mb-[12px] flex items-center gap-2">
            <img
              src={layoutIcon}
              alt="Platform Overview"
              className="h-[20px] w-[20px] object-contain"
            />

            <span
              className="
                font-['Manrope']
                text-[12px]
                font-medium
                text-[#252D27]
              "
            >
              Platform Overview
            </span>
          </div>

          {/* MAIN HEADING */}

          <h1
            className="
              max-w-[569px]
              font-['Barlow']
              text-[34px]
              font-bold
              leading-[1.08]
              text-[#252D27]
              sm:text-[40px]
              lg:text-[48px]
              lg:leading-[52px]
            "
          >
            Everything You Need to
            <br />
            Run Your{" "}
            <span className="text-[#168A45]">
              Grocery Business
            </span>
          </h1>

          {/* DESCRIPTION */}

          <p
            className="
              mt-[12px]
              max-w-[766px]
              font-['Manrope']
              text-[13px]
              font-normal
              leading-[20px]
              text-[#252D27]/70
              sm:text-[15px]
              sm:leading-[24px]
              lg:text-[18px]
              lg:leading-[27px]
            "
          >
            A complete solution to manage orders, inventory, customers,
            and deliveries — all in one place.
          </p>
        </div>

        {/* FEATURE CARDS + GROCERY IMAGE */}

        <div className="relative min-h-[300px] lg:min-h-[320px]">
          {/* LEFT FEATURE CARDS */}

          <div
            className="
              relative
              z-10
              grid
              w-full
              grid-cols-2
              gap-[12px]
              sm:gap-[15px]
              lg:w-[48%]
            "
          >
            {features.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          {/* RIGHT GROCERY IMAGE */}

          <div
            className="
              pointer-events-none
              absolute
              right-0
              top-[-85px]
              z-20
              flex
              w-[55%]
              items-start
              justify-end
              max-lg:relative
              max-lg:top-0
              max-lg:mt-6
              max-lg:w-full
              max-lg:justify-center
            "
          >
            <img
              src={platformVisual}
              alt="Getfaster grocery delivery application"
              className="
                h-auto
                w-full
                max-w-[570px]
                object-contain
              "
            />
          </div>
        </div>
      </section>

      {/* =================================
          2. POWERFUL FEATURES GREEN SECTION
      ================================= */}

      <section
        className="
          relative
          z-10
          mx-auto
          mt-[-5px]
          w-full
          max-w-[1200px]
          px-0
          pb-[100px]
          sm:px-4
        "
      >
        <div
          className="
            relative
            min-h-[720px]
            overflow-visible
            rounded-[38px]
            px-5
            pb-[190px]
            pt-[65px]
            text-white
            sm:px-10
            md:px-14
            lg:px-[55px]
          "
        >
          {/* GREEN SVG BACKGROUND */}

          <img
            src={greenBackground}
            alt=""
            aria-hidden="true"
            className="
              absolute
              inset-0
              z-0
              h-full
              w-full
              rounded-[38px]
              object-fill
            "
          />

          {/* GREEN SECTION CONTENT */}

          <div className="relative z-10">
            {/* POWERFUL FEATURES BADGE */}

            <div className="mb-4 flex justify-center">
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-white
                  px-3
                  py-1.5
                "
              >
                <img
                  src={layoutIcon}
                  alt=""
                  className="h-[16px] w-[16px] object-contain"
                />

                <span
                  className="
                    text-[11px]
                    font-semibold
                    text-[#252D27]
                  "
                >
                  Powerful Features
                </span>
              </div>
            </div>

            {/* HEADING */}

            <h2
              className="
                mx-auto
                max-w-[650px]
                text-center
                font-['Barlow']
                text-[30px]
                font-bold
                leading-[1.12]
                text-white
                sm:text-[36px]
                md:text-[40px]
              "
            >
              Everything to Keep Your Delivery
              <br className="hidden sm:block" />
              Business Moving
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mx-auto
                mt-3
                max-w-[560px]
                text-center
                font-['Manrope']
                text-[12px]
                leading-[20px]
                text-white/80
                sm:text-[13px]
                sm:leading-[22px]
              "
            >
              Simplify daily operations with smart tools designed to manage
              orders, products, inventory, and deliveries efficiently.
            </p>

            {/* FEATURE GRID */}

            <div
              className="
                mx-auto
                mt-8
                grid
                max-w-[1000px]
                grid-cols-1
                gap-x-[45px]
                md:grid-cols-2
                md:gap-x-[45px]
              "
            >
              {powerfulFeatures.map((item, index) => (
                <PowerfulFeatureCard
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================
          3. DASHBOARD IMAGE + BOTTOM HEADING
      ================================= */}

      <section
        className="
          relative
          z-20
          mx-auto
          mt-[-300px]
          flex
          w-full
          max-w-[1200px]
          flex-col
          items-center
          justify-between
          gap-5
          px-5
          pb-[45px]
          md:flex-row
          md:items-center
          md:gap-0
          md:px-0
        "
      >
        {/* LEFT SIDE DASHBOARD IMAGE */}

        <div
          className="
            relative
            z-20
            flex
            w-full
            items-center
            justify-center
            md:w-[67%]
            md:justify-start
          "
        >
          <img
            src={dashboardImage}
            alt="Getfaster dashboard laptop and mobile preview"
            className="
              h-auto
              w-full
              max-w-[680px]
              object-contain
            "
          />
        </div>

        {/* RIGHT SIDE HOW IT WORKS + HEADING */}

        <div
          className="
            relative
            z-30
            flex
            w-full
            items-center
            justify-center
            gap-3
            md:w-[33%]
            md:justify-end
            md:gap-4
          "
        >
          {/* HOW IT WORKS ICON ABOVE DESCRIPTION */}

          <div
            className="
              flex
              shrink-0
              flex-col
              items-center
              gap-2
            "
          >
            <img
              src={howItWorksIcon}
              alt="How it Works"
              className="
                h-[38px]
                w-[38px]
                object-contain
              "
            />

            <span
              className="
                whitespace-nowrap
                text-[11px]
                font-medium
                text-[#252D27]
              "
            >
              How it Works
            </span>
          </div>

          {/* BOTTOM HEADING */}

          <div className="max-w-[330px]">
            <h2
              className="
                font-['Barlow']
                text-[27px]
                font-bold
                leading-[1.08]
                text-[#252D27]
                sm:text-[32px]
                lg:text-[34px]
              "
            >
              Get Your Grocery
              <br />
              Delivery{" "}
              <span className="text-[#168A45]">
                Business
              </span>
              <br />
              <span className="text-[#168A45]">
                Up and Running
              </span>
            </h2>
          </div>
        </div>
      </section>
    </main>
  );
}