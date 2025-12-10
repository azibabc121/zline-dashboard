"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";

export default function AnnouncementsSection() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = useRef({});

  const announcements = [
    {
      id: 1,
      author: "Coach Martinez",
      date: "Oct 27, 2025, 10:30 AM",
      title: "Tournament This Saturday",
      description:
        "Great practice today! Remember, we have a tournament this Saturday at 9 AM. Please arrive 30 minutes early",
      attachment: {
        name: "teamList.pdf",
        pdfImg: "/images/teamlist.png",
        pdfImgAlt: "Team List",
      },
    },
    {
      id: 2,
      author: "Coach Martinez",
      date: "Oct 27, 2025, 10:30 AM",
      title: "New Team Jerseys",
      description:
        "New team jerseys have arrived! You can pick them up from the front desk.",
      attachment: {
        name: "image-2.jpg",
        pdfImg: "/images/teamlist1.png",
        pdfImgAlt: "Team List",
      },
    },
    {
      id: 3,
      author: "Coach Martinez",
      date: "Oct 27, 2025, 10:30 AM",
      title: null,
      description: null,
      attachment: null,
    },
  ];

  const menuOptions = [
    { label: "Edit", icon: "✏️" },
    { label: "Pin", icon: "📌" },
    { label: "Archive", icon: "📦" },
    { label: "Delete", icon: "🗑️" },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        openDropdown &&
        dropdownRefs.current[openDropdown] &&
        !dropdownRefs.current[openDropdown].contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  return (
    <>
      <div className="flex sm:hidden mb-3 flex-col sm:flex-row items-start justify-center gap-3 bg-[#dfe4ea] rounded-2xl px-3 sm:px-4 py-2 sm:py-3 w-full">
        <div className="w-full ">
          <h3 className="text-lg sm:text-xl font-normal text-[#0F1D2E]">
            Next Event
          </h3>
          <div className="flex items-start flex-col gap-2 bg-[#e2e7ee] shadow-sm rounded-[10px] px-2 sm:px-3 py-2 mt-2 sm:mt-3 w-full">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="text-base sm:text-lg font-normal text-[#0F1D2E]">
                02:00
              </div>

              <div className="w-1 bg-[#F3BC48] h-7 sm:h-9 rounded" />
              <div className="text-left">
                <p className="text-xs sm:text-sm font-light text-gray-400">
                  {" "}
                  29 Oct 2025
                </p>
                <p className="text-xs sm:text-sm font-normal text-[#0F1D2E]">
                  Tournament Day
                </p>
              </div>
            </div>
            <hr className="border-black/10 w-full" />

            <p className="text-sm sm:text-base font-semibold text-[#1B1B1B] leading-5">
              Annual soccer tournament. All teams will compete. Please arrive 30
              minutes early for warm-up.
            </p>
            <button className="flex items-center gap-2 bg-[#eff2f5]  px-2 sm:px-3.5 mt-2 py-2 rounded-[60px] text-xs text-gray-700 cursor-pointer">
              <Image
                src="/images/pdf_link.png"
                alt="linkicon"
                width={40}
                height={40}
                className="size-[13px] object-cover"
              />{" "}
              <span className="text-xs sm:text-sm text-[#1B1B1B] font-semibold">
                details.pdf
              </span>
            </button>
          </div>
        </div>
      </div>
      <section className="bg-[#e7f0f4] rounded-2xl px-3 sm:px-4 py-2 sm:py-3 w-full">
        <div className="w-full">
          <h2 className="text-lg sm:text-xl font-semibold text-[#1B1B1B] mb-3">
            Announcements
          </h2>

          <div className="space-y-3 sm:space-y-4 w-full">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-[#f7f8f8] rounded-[20px] p-3 sm:p-5 shadow-sm  "
              >
                <div className="flex items-start justify-between mb-3 w-full gap-2">
                  <div className="flex items-center justify-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <Image
                      src="/images/user_img.png"
                      alt={announcement.author}
                      width={40}
                      height={40}
                      className="rounded-full size-10 sm:size-[54px] object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#1B1B1B] text-sm sm:text-base truncate">
                        {announcement.author}
                      </p>
                      <p className="text-xs text-[#594e4e] font-semibold truncate">
                        {announcement.date}
                      </p>
                    </div>
                  </div>
                  <div
                    className="relative flex-shrink-0"
                    ref={(el) => (dropdownRefs.current[announcement.id] = el)}
                  >
                    <button
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === announcement.id
                            ? null
                            : announcement.id
                        )
                      }
                      className="p-1 hover:bg-gray-100 bg-white size-9 sm:size-[45px] flex items-center justify-center rounded-full transition-colors flex-shrink-0"
                    >
                      <BsThreeDots className="text-gray-600  text-lg" />
                    </button>

                    <AnimatePresence>
                      {openDropdown === announcement.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden"
                        >
                          {menuOptions.map((option, index) => (
                            <motion.button
                              key={option.label}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              onClick={() => {
                                console.log(
                                  `${option.label} clicked for announcement ${announcement.id}`
                                );
                                setOpenDropdown(null);
                              }}
                              className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                            >
                              <span className="text-base">{option.icon}</span>
                              <span className="text-sm text-gray-700">
                                {option.label}
                              </span>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <hr className="border-black/10 my-2 w-full" />

                <h3 className="font-semibold text-lg sm:text-2xl text-[#0F1D2E] mb-2 mt-2 sm:mt-[14px]">
                  {announcement.title}
                </h3>

                <p className="text-sm sm:text-base font-semibold leading-5 sm:leading-[22px] text-[#1B1B1B] mb-3">
                  {announcement.description}
                </p>

                {announcement.attachment && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-white  px-2 sm:px-3 py-2 rounded-[60px] text-xs text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer overflow-x-auto">
                      <Image
                        src={announcement.attachment.pdfImg}
                        alt={announcement.attachment.pdfImgAlt}
                        width={40}
                        height={40}
                        className="rounded-full size-7 sm:size-[30px] object-cover flex-shrink-0"
                      />{" "}
                      <span className="text-xs sm:text-sm text-[#1B1B1B] font-semibold truncate">
                        {announcement.attachment.name}
                      </span>
                      <span className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        ×
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
