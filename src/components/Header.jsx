"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navItems = ["Dashboard", "Calendar", "Attendance", "Photos", "Badges"];

  const dropdownMenuItems = [
    { icon: "👤", label: "Profile" },
    { icon: "⚙️", label: "Settings" },
    { icon: "📊", label: "My Statistics" },
    { icon: "🎓", label: "Academic Record" },
    { icon: "📋", label: "Documents" },
    { icon: "🚪", label: "Logout" },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const items = [
    { key: 'signal', src: '/images/signal.png', label: 'Signal' },
    { key: 'wifi', src: '/images/wifi.png', label: 'WiFi' },
    { key: 'battery', src: '/images/battery.png', label: 'Battery' },
  ];
  return (
    <header className=" w-full mt-3">
      <div className="w-full block sm:hidden mt-[14px]">
        <div className="mx-auto w-full flex items-center justify-between">
          <p className="text-black font-bold text-lg ml-[34px]">9:42</p>
          <div className="flex items-center gap-5 px-4">
            {items.map((it) => (
              <button
                key={it.key}
                className="flex flex-col items-center gap-1 focus:outline-none"
              >
                <div className="w-6 h-6 relative ">
                  <Image src={it.src} alt={it.label} fill className="object-contain" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center sm:justify-between justify-end px-4 sm:px-6 py-[8px] flex-wrap sm:flex-nowrap gap-10 sm:gap-0">

        <div className="flex-shrink-0">
          <Image
            src="/images/logo.png"
            alt="Carolina"
            width={50}
            height={50}
            priority
            className="w-10 sm:w-[50px] h-[64px] w-[90px] sm:h-[50px]"
          />
        </div>

        <nav className="sm:flex hidden gap-1 sm:gap-2 rounded-[60px] bg-white/40 px-1 sm:px-2 py-1 flex-wrap sm:flex-nowrap text-xs sm:text-base">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`px-3 sm:px-6 cursor-pointer  py-[10px] sm:py-[14px] font-medium text-xs sm:text-base rounded-full transition-colors ${
                activeTab === item ? 'bg-yellow-400 text-black' : ' text-black '
              }`}
              style={activeTab === item ? { backgroundColor: '#F3BC48' } : {}}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex cursor-pointer items-center gap-1 sm:gap-3 hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/user_profile.png"
              alt="User Profile"
              width={40}
              height={40}
              className="rounded-full size-[57px] sm:size-[48px]"
            />
            <div className="text-left hidden sm:block">
              <p className="text-xs sm:text-ls font-medium text-[#173151]">
                Anton G.
              </p>
              <p className="text-xs font-medium text-[#6F6F6F]">Student</p>
            </div>

            <motion.div
              animate={{ rotate: dropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/images/arrow-down.png"
                alt="Dropdown"
                width={20}
                height={20}
                className="hidden sm:block"
              />
            </motion.div>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50"
              >
                {dropdownMenuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      setDropdownOpen(false);
                      if (item.label === "Logout") {
                        console.log("Logging out...");
                      }
                    }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
