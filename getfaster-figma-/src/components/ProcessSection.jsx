import storeImage from "../assets/store.png";
import orderImage from "../assets/order.png";
import deliveryImage from "../assets/deliver.png";
import growthImage from "../assets/business.png";

const steps = [
  {
    image: storeImage,
    title: "Set Up Your Store",
  },
  {
    image: orderImage,
    title: "Receive Orders",
  },
  {
    image: deliveryImage,
    title: "Manage Delivery",
  },
  {
    image: growthImage,
    title: "Grow Your Business",
  },
];

function ProcessCard({ step, index }) {
  return (
    <div className="relative w-[250px] h-[283px] shrink-0">

      {/* COMPLETE CARD IMAGE */}
      <img
        src={step.image}
        alt={step.title}
        className="w-[250px] h-[283px] object-contain"
      />

      {/* CONNECTING ARROW */}
      {index !== 3 && (
        <div className="hidden lg:flex absolute
          top-[72%] -right-[66px] w-[66px]
          items-center justify-center z-20">

          {/* DASHED LINE */}
          <div className="absolute w-full
            border-t-2 border-dashed border-[#168A45]">
          </div>

          {/* ARROW CIRCLE */}
          <div className="relative w-[25px] h-[25px]
            rounded-full bg-[#168A45]
            border-[3px] border-[#FAF9F7]
            flex items-center justify-center">

            <span className="text-white text-[16px]">
              →
            </span>

          </div>
        </div>
      )}

    </div>
  );
}

export default function ProcessSection() {
  return (
    <section className="w-full bg-[#FAF9F7] py-8 px-5">

      <div className="max-w-[1199px] mx-auto">

        {/* DESCRIPTION */}
        <p className="font-['Manrope'] font-normal
          text-[18px] leading-[27px]
          tracking-normal text-[#252D27]/70
          mb-[20px]">

          A simple and streamlined process to take your business online
          with Getfaster.

        </p>

        {/* PROCESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:flex lg:justify-between
          gap-y-10 gap-x-5">

          {steps.map((step, index) => (
            <ProcessCard
              key={step.title}
              step={step}
              index={index}
            />
          ))}

        </div>

      </div>

    </section>
  );
}