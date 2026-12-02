
import platformVisual from "../assets/Fresh Groceries at Your Doorstep 1.png";

const layoutIcon = "/src/assets/layout.png";

const features = [
  {
    icon: "/src/assets/ordering.svg",
    title: "Online Ordering",
    description: "Let customers shop groceries anytime.",
  },
  {
    icon: "/src/assets/inventory.png",
    title: "Inventory Control",
    description: "Keep your stock always in sync.",
  },
  {
    icon: "/src/assets/keyline-icons_moped-fill.png",
    title: "Fast Delivery",
    description: "Get orders to customers quickly.",
  },
  {
    icon: "/src/assets/mdi_account-group.png",
    title: "Customer Management",
    description: "Manage all your customers easily.",
  },
  {
    icon: "/src/assets/insight.png",
    title: "Business Insights",
    description: "Track sales, orders, and performance.",
  },
  {
    icon: "/src/assets/manage.png",
    title: "Easy to Manage",
    description: "A simple platform for your team.",
  },
];

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-[#F1F8EB] rounded-2xl p-5 min-h-[115px]">
      <div className="w-10 h-10 rounded-xl bg-[#DDF0D8] flex items-center justify-center mb-3">
        <img
          src={icon}
          alt={title}
          className="w-5 h-5 object-contain"
        />
      </div>

      <h3 className="font-bold text-[16px] text-[#252D27]">
        {title}
      </h3>

      <p className="text-[13px] leading-[18px] text-[#252D27B2] mt-1">
        {description}
      </p>
    </div>
  );
}

export default function PlatformOverview() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#EDF8E3] rounded-[14px] px-3 py-2 mb-6">
              <img
                src={layoutIcon}
                alt=""
                className="w-[15px] h-[15px] object-contain"
              />

              <span className="text-[13px] font-semibold text-[#252D27]">
                Platform Overview
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-bold font-['Barlow'] text-[40px] md:text-[48px] leading-[1.08] text-[#252D27]">
              Everything You Need to
              <br />
              Run Your{" "}
              <span className="text-[#168B4A]">
                Grocery Business
              </span>
            </h2>

            {/* Description */}
            <p className="font-['Manrope'] text-[16px] md:text-[18px] leading-[27px] text-[#252D27B2] mt-5 max-w-[766px]">
              A complete solution to manage orders, inventory, customers,
              and deliveries — all in one place.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full">
            <img
              src={platformVisual}
              alt="Fresh groceries at your doorstep"
              className="w-full h-auto object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
