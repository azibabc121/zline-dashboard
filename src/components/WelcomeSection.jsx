"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WelcomeSection() {
  const [selection, setSelection] = useState({
    name: "Davidson Elementary",
    grade: "Grade 4",
    day: "Wednesdays",
  });
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const options = [
    { name: "Davidson Elementary", grade: "Grade 4", day: "Wednesdays" },
    { name: "Lincoln Middle", grade: "Grade 5", day: "Tuesdays" },
    { name: "Ridgeview Academy", grade: "Grade 3", day: "Fridays" },
  ];

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="  py-3 sm:py-6 w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">

        <div className="w-full sm:w-auto">
          <h1 className="text-[26px] sm:text-[46px] font-normal leading-7 sm:leading-[50px] text-[#173151] mb-2">
            Welcome back, Anton! 👋
          </h1>

          <div className="sm:hidden text-[#1B1B1B] cursor-pointer mt-2 sm:mt-[12px] text-[13px] sm:text-base font-medium flex items-center gap-2 rounded-[60px] bg-transparent px-2 py-1 w-fit flex-wrap">
            <span>{selection.name}</span>
            <span className="inline">•</span>
            <span>{selection.grade}</span>
            <span className="inline">•</span>
            <div className="flex items-center gap-1">
              {selection.day}
              <Image src="/images/arrow-down.png" alt="Dropdown" width={14} height={14} className="w-3 h-3 ml-1 sm:block hidden" />
            </div>
          </div>

          <div className="hidden sm:inline-block relative" ref={ref}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="text-[#1B1B1B] mt-2 sm:mt-[12px] text-[15px] sm:text-base font-medium flex items-center gap-2 rounded-[60px] sm:bg-white/40 bg-transparent px-3 py-2 w-fit"
            >
              <span>{selection.name}</span>
              <span className="mx-2">•</span>
              <span>{selection.grade}</span>
              <span className="mx-2">•</span>
              <span className="flex items-center gap-1">
                {selection.day}
                <Image src="/images/arrow-down.png" alt="Toggle" width={14} height={14} className="ml-2" />
              </span>
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50"
                >
                  {options.map((opt, i) => (
                    <button
                      key={`${opt.name}-${i}`}
                      onClick={() => {
                        setSelection(opt);
                        setOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b last:border-b-0"
                    >
                      <div className="text-sm font-medium text-[#0F1D2E]">{opt.name}</div>
                      <div className="text-xs text-gray-500">{opt.grade} • {opt.day}</div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="sm:flex hidden gap-4 sm:gap-12 w-full sm:w-auto">
          <div className="text-left">
            <p className="text-3xl sm:text-[60px] font-normal text-[#0F1D2E]">50</p>
            <p className="text-[#000000] text-xs sm:text-base">Attendance Streak</p>
          </div>
          <div className="text-left">
            <p className="text-3xl sm:text-[60px] font-normal text-[#0F1D2E]">15</p>
            <p className="text-[#000000] text-xs sm:text-base">Badges Earned</p>
          </div>
        </div>
      </div>
    </section>
  );
}
