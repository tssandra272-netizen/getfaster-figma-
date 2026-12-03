import React, { useState } from "react";
import { Plus, Minus, MessageSquare } from "lucide-react";

export default function FAQSection() {
  // State to track which FAQ is open. Default is 0 (first item open).
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is Getfaster?",
      answer:
        "Getfaster is an all-in-one grocery delivery management platform that helps businesses manage online orders, products, inventory, customers, and deliveries through a centralized system. It includes dedicated apps and tools to simplify daily operations and grow your grocery business.",
    },
    {
      question: "How does the Getfaster platform work?",
      answer:
        "Getfaster connects your storefront, inventory system, delivery partners, and customers in real-time. You receive orders, assign them to drivers, and track everything from a single dashboard.",
    },
    {
      question: "Can I manage multiple grocery stores?",
      answer:
        "Yes, Getfaster allows you to manage multiple store locations, track inventory across different branches, and route deliveries from the nearest store to the customer.",
    },
    {
      question: "Does Getfaster include a customer mobile app?",
      answer:
        "Absolutely. We provide a fully branded, ready-to-use customer mobile app (iOS and Android) where your customers can browse products, place orders, and track deliveries.",
    },
    {
      question: "Can I track deliveries in real time?",
      answer:
        "Yes, both you and your customers can track delivery partners in real-time on a map. You can monitor their progress, estimated arrival times, and order status seamlessly.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-[#F4F9F1] py-20 px-4 sm:px-6 font-['Manrope'] text-[#252D27]">
      <div className="max-w-[800px] mx-auto">
        
        {/* ============================== */}
        {/* HEADER SECTION */}
        {/* ============================== */}
        <div className="flex flex-col items-center text-center mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1.5 mb-5 shadow-sm border border-gray-100">
            <div className="bg-[#F5C518] rounded-full p-1">
              <MessageSquare className="w-3 h-3 text-white fill-white" />
            </div>
            <span className="text-[12px] font-semibold text-[#252D27]">
              FAQ
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-['Barlow'] font-bold text-[36px] md:text-[46px] leading-[1.1] text-[#252D27]">
            Got Questions? <br />
            <span className="text-[#168A45]">We've Got Answers.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[15px] leading-[1.6] text-[#252D27]/70 max-w-[500px] mt-4">
            Find answers to common questions about Getfaster and how it helps
            manage your grocery delivery business.
          </p>
        </div>

        {/* ============================== */}
        {/* FAQ LIST SECTION */}
        {/* ============================== */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#F4F9F1] border-2 border-[#168A45]"
                    : "bg-white border border-gray-200"
                }`}
              >
                {/* Question Row (Clickable) */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    {/* Number Badge */}
                    <div
                      className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-bold ${
                        isOpen
                          ? "bg-[#E6F3DF] text-[#168A45]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    
                    {/* Question Text */}
                    <span
                      className={`font-bold text-[16px] sm:text-[17px] ${
                        isOpen ? "text-[#252D27]" : "text-[#252D27]/80"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  {/* Toggle Icon (+ / -) */}
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${
                      isOpen
                        ? "bg-[#168A45] border-[#168A45] text-white"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Answer Content (Animated) */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-6 pt-0 text-[14px] sm:text-[15px] leading-[1.6] text-[#252D27]/70 pl-[4.5rem]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}