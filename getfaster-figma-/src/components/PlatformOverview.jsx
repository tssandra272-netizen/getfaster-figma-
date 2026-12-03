import platformVisual from "../assets/Fresh Groceries at Your Doorstep 1.png";
import layoutIcon from "../assets/overview.png";

// നിങ്ങളുടെ import ചെയ്ത icons
import orderingIcon from "../assets/ordering.svg";
import inventoryIcon from "../assets/inventory.png";
import fastDeliveryIcon from "../assets/keyline-icons_moped-fill.png";
import customerIcon from "../assets/mdi_account-group.png";
import insightIcon from "../assets/insights.png";
import manageIcon from "../assets/manage.png";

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
    description: "Manage all your customers easily.",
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

const powerfulFeatures = [
  {
    icon: smartOrderIcon,
    title: "Smart Order Management",
    description: "Manage incoming orders and updates effortlessly.",
  },
  {
    icon: inventoryMgmtIcon,
    title: "Inventory Management",
    description: "Monitor stock levels and product availability in real time.",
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

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-[#F1F8EB] rounded-2xl p-5 min-h-[115px]">
      <div className="w-10 h-10 rounded-xl bg-[#DDF0D8] flex items-center justify-center mb-3">
        {icon && (
          <img src={icon} alt={title} className="w-5 h-5 object-contain" />
        )}
      </div>

      <h3 className="font-bold text-[16px] text-[#252D27]">{title}</h3>

      <p className="text-[13px] leading-[18px] text-[#252D27B2] mt-1">
        {description}
      </p>
    </div>
  );
}

export default function PlatformOverview() {
  return (
    <main>
      /{/* 1. PLATFORM OVERVIEW SECTION */}
<section className="w-full bg-white pt-16 pb-0">
  <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT CONTENT */}
      <div className="lg:col-span-6">
        {/* ... unchanged left content ... */}
      </div>

      {/* RIGHT IMAGE — moved down to overlay green section */}
      <div className="lg:col-span-6 w-full relative z-30 flex justify-center lg:justify-end lg:translate-y-24 lg:-mb-24">
        {platformVisual && (
          <img
            src={platformVisual}
            alt="Getfaster grocery delivery mobile app and basket"
            className="w-full max-w-[696px] h-auto object-contain"
          />
        )}
      </div>
    </div>
  </div>
</section>

      {/* 2. POWERFUL FEATURES GREEN SECTION */}
<section className="w-full bg-white pb-32 px-4 relative z-10">
  <div className="max-w-[1200px] mx-auto relative">
    {/* ... rest unchanged ... */}
          {/* Green Box with Slanted Top & Bottom Overflow */}
          <div className="relative bg-[#168A45] rounded-[42px] px-6 sm:px-12 md:px-16 pt-16 pb-52 sm:pb-60 text-white shadow-lg">
            {/* Subtle Slanted Top Edge */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-x-0 -top-4 h-14 bg-[#168A45] rounded-t-[42px] -skew-y-2 origin-top-left pointer-events-none"
            />

            <div className="relative z-10">
              {/* BADGE */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 bg-white rounded-[12px] px-3 py-1.5 shadow-2xs">
                  {layoutIcon && (
                    <img
                      src={layoutIcon}
                      alt="Powerful Features"
                      className="w-[16px] h-[16px] object-contain"
                    />
                  )}
                  <span className="text-[12px] font-semibold text-[#252D27]">
                    Powerful Features
                  </span>
                </div>
              </div>

              {/* HEADING */}
              <h2 className="font-['Barlow'] font-bold text-center text-[32px] sm:text-[40px] md:text-[44px] leading-[1.12] max-w-[650px] mx-auto text-white">
                Everything to Keep Your Delivery
                <br />
                Business Moving
              </h2>

              {/* SUBTITLE */}
              <p className="font-['Manrope'] text-center text-[13px] sm:text-[15px] leading-[22px] text-white/80 max-w-[560px] mx-auto mt-3">
                Simplify daily operations with smart tools designed to manage
                orders, products, inventory, and deliveries efficiently.
              </p>

              {/* 2-COLUMN FEATURE GRID */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-14">
                {powerfulFeatures.map((item, index) => {
                  const isLastRowDesktop = index >= powerfulFeatures.length - 2;
                  const isLastItemMobile =
                    index === powerfulFeatures.length - 1;

                  return (
                    <div
                      key={index}
                      className={`flex items-start gap-4 py-5 border-white/15 ${
                        !isLastItemMobile ? "border-b" : ""
                      } ${isLastRowDesktop ? "md:border-b-0" : "md:border-b"}`}
                    >
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-2xs">
                        {item.icon && (
                          <img
                            src={item.icon}
                            alt={item.title}
                            className="w-5 h-5 object-contain"
                          />
                        )}
                      </div>

                      <div>
                        <h3 className="font-['Barlow'] font-bold text-[16px] sm:text-[17px] text-white">
                          {item.title}
                        </h3>
                        <p className="font-['Manrope'] text-[12px] sm:text-[13px] leading-[18px] text-white/80 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* OVERLAPPING LAPTOP & MOBILE MOCKUP (Overflowing Bottom of Green Card) */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-24 sm:-bottom-28 w-[95%] max-w-[680px] z-20 flex items-end justify-center">
              {/* Laptop Mockup */}
              <div className="w-full max-w-[540px]">
                <div className="bg-[#1F2421] rounded-t-2xl p-2.5 sm:p-3 shadow-2xl border-2 border-gray-700">
                  <div className="bg-white rounded-lg overflow-hidden text-[#252D27]">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-gray-100">
                      <span className="text-[#168A45] font-extrabold italic text-sm sm:text-base tracking-tight">
                        Getfaster
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="relative p-1 rounded-full bg-gray-100 text-gray-600">
                          <Bell className="w-3 h-3" />
                          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
                        </div>
                        <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center text-[10px] font-semibold">
                          A
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 min-h-[165px]">
                      <div className="col-span-3 border-r border-gray-100 p-2 space-y-1 text-[10px]">
                        <div className="flex items-center gap-1.5 bg-[#168A45] text-white px-2 py-1 rounded font-medium">
                          <Home className="w-3 h-3" />
                          <span>Dashboard</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500 px-2 py-1">
                          <ShoppingBag className="w-3 h-3" />
                          <span>Orders</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500 px-2 py-1">
                          <Package className="w-3 h-3" />
                          <span>Products</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500 px-2 py-1">
                          <Warehouse className="w-3 h-3" />
                          <span>Inventory</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500 px-2 py-1">
                          <UserCheck className="w-3 h-3" />
                          <span>Customers</span>
                        </div>
                      </div>

                      <div className="col-span-9 p-3">
                        <p className="text-[11px] font-bold text-[#252D27] mb-2">
                          Dashboard
                        </p>

                        <div className="grid grid-cols-3 gap-2 mb-3">
                          <div className="p-2 rounded-lg border border-gray-100 bg-gray-50/70">
                            <p className="text-[9px] text-gray-400">
                              Today's Orders
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-[#252D27] mt-0.5">
                              248
                            </p>
                          </div>
                          <div className="p-2 rounded-lg border border-gray-100 bg-gray-50/70">
                            <p className="text-[9px] text-gray-400">
                              Total Sales
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-[#252D27] mt-0.5">
                              ₹42,560
                            </p>
                          </div>
                          <div className="p-2 rounded-lg border border-gray-100 bg-gray-50/70">
                            <p className="text-[9px] text-gray-400">
                              Active Deliveries
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-[#168A45] mt-0.5">
                              36
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-12 gap-2 items-end">
                          <div className="col-span-7 p-2 rounded-lg border border-gray-100">
                            <p className="text-[9px] font-semibold text-gray-600 mb-1.5">
                              Sales Overview
                            </p>
                            <div className="flex items-end gap-1.5 h-10">
                              {[40, 65, 50, 85, 70, 95, 80].map((h, i) => (
                                <div
                                  key={i}
                                  style={{ height: `${h}%` }}
                                  className="flex-1 bg-[#168A45]/80 rounded-t-xs"
                                />
                              ))}
                            </div>
                          </div>
                          <div className="col-span-5 p-2 rounded-lg border border-gray-100">
                            <p className="text-[9px] font-semibold text-gray-600 mb-1">
                              Recent Orders
                            </p>
                            <div className="space-y-1 text-[8px] text-gray-500">
                              <div className="flex justify-between">
                                <span>#GF1287</span>
                                <span className="text-amber-600 font-medium">
                                  Preparing
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>#GF1286</span>
                                <span className="text-[#168A45] font-medium">
                                  Delivered
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-3 bg-gradient-to-b from-gray-300 to-gray-500 rounded-b-xl mx-2 shadow-md" />
              </div>

              {/* Overlapping Smartphone Mockup */}
              <div className="hidden sm:block -ml-10 w-36 bg-[#1F2421] rounded-t-[24px] p-1.5 shadow-2xl border-2 border-gray-700 relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-7 left-1 flex gap-1 -rotate-12"
                >
                  <span className="w-1 h-4 bg-amber-400 rounded-full" />
                  <span className="w-1 h-5 bg-amber-400 rounded-full translate-y-1" />
                  <span className="w-1 h-3.5 bg-amber-400 rounded-full translate-y-1.5" />
                </div>

                <div className="bg-white rounded-t-[18px] p-2.5 pt-3 min-h-[165px] text-[#252D27]">
                  <div className="w-10 h-2 bg-[#1F2421] rounded-full mx-auto mb-2" />
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#168A45] font-extrabold italic text-xs">
                      Getfaster
                    </span>
                    <TrendingUp className="w-3 h-3 text-[#168A45]" />
                  </div>

                  <div className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-1 text-[9px] text-gray-400 mb-2">
                    <Search className="w-2.5 h-2.5" />
                    <span>Search groceries...</span>
                  </div>

                  <div className="p-2 rounded-lg bg-[#F1F8EB] border border-[#DDF0D8]">
                    <p className="text-[9px] font-bold text-[#168A45]">
                      Deals for You
                    </p>
                    <div className="grid grid-cols-3 gap-1 mt-1.5">
                      <div className="h-6 rounded bg-red-100" />
                      <div className="h-6 rounded bg-amber-100" />
                      <div className="h-6 rounded bg-emerald-100" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}