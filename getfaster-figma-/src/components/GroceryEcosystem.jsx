
import { LayoutGrid } from "lucide-react";

import ecosystemDevices from "../assets/GetfasterGrocery.svg";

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
    <section className="w-full bg-white py-20 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#238B45] px-5 py-2 rounded-full mb-5">
            <LayoutGrid size={18} />
            <span className="text-sm font-semibold">
              Our plateform
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#252525] mb-5">
            A Complete Grocery Delivery Ecosystem
          </h2>

          <p className="text-base md:text-lg text-[#666666] max-w-[850px] mx-auto leading-7">
            Everything you need to run, manage, and grow your grocery
            delivery business — all in one platform.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Image */}
          <div className="flex justify-center items-center">
            <img
              src={ecosystemDevices}
              alt="Getfaster grocery delivery ecosystem"
              className="w-full max-w-[550px] h-auto object-contain"
            />
          </div>

          {/* Right App List */}
          <div className="flex flex-col gap-5">
            {apps.map((app, index) => (
              <div
                key={index}
                className="flex items-center gap-5 p-5 rounded-2xl border border-[#E5E5E5] bg-white hover:border-[#239B50] hover:shadow-md transition-all duration-300"
              >
                {/* Downloaded Icon */}
                <div className="w-14 h-14 shrink-0 rounded-xl bg-[#EAF6ED] flex items-center justify-center">
                  <img
                    src={app.icon}
                    alt={app.title}
                    className="w-8 h-8 object-contain"
                  />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-lg font-bold text-[#252525] mb-1">
                    {app.title}
                  </h3>

                  <p className="text-sm md:text-base text-[#666666] leading-6">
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
