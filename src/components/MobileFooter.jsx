"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function MobileFooter() {
  const [active, setActive] = useState('Home');

  const items = [
    { key: 'Home', label: 'Home', src: '/images/home.png' },
    { key: 'Calendar', label: 'Calendar', src: '/images/calender.png' },
    { key: 'Attendance', label: 'Attendance', src: '/images/attendance.png' },
    { key: 'Photos', label: 'Photos', src: '/images/photo.png' },
    { key: 'Account', label: 'Account', src: '/images/account.png' },
  ];

  return (
    <div className="w-full block sm:hidden">
      <div className="mx-auto max-w-full ">
        <div className="bg-[#0f2433] text-white  py-3">
          <div className="flex items-center justify-between px-4">
            {items.map((it) => (
              <button
                key={it.key}
                onClick={() => setActive(it.key)}
                className="flex flex-col items-center gap-1 focus:outline-none"
              >
                <div className={`w-6 h-6 relative ${active === it.key ? 'filter-none' : 'opacity-80'} `}>
                  <Image src={it.src} alt={it.label} fill className="object-contain" />
                </div>
                <span className={`text-[12px] ${active === it.key ? 'text-[#F3BC48]' : 'text-white/80'}`}>
                  {it.label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex justify-center mt-[18px]">
            <div className="w-[194px] h-1 bg-gray-500 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
