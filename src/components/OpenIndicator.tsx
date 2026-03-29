"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export default function OpenIndicator() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const checkTime = () => {
      // Get current time in Pakistan timezone
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = { timeZone: "Asia/Karachi", hour: "numeric", hour12: false };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      const hour = parseInt(formatter.format(date), 10);
      
      // Open from 16:00 (4 PM) to 02:00 (2 AM)
      // Since it crosses midnight, hour >= 16 OR hour < 2
      if (hour >= 16 || hour < 2) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    checkTime();
    const interval = setInterval(checkTime, 60000); // check every minute
    
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
      <div className={`w-2.5 h-2.5 rounded-full mr-2 ${isOpen ? "bg-[#25D366] animate-pulse shadow-[0_0_8px_#25D366]" : "bg-red-500"}`}></div>
      <Clock className="w-4 h-4 mr-2 text-gray-300" />
      <span className="text-sm font-medium text-white shadow-sm">
        {isOpen ? "Open Now" : "Closed"}
      </span>
      <span className="text-xs text-gray-400 ml-2 hidden sm:inline">
        (4 PM - 2 AM)
      </span>
    </div>
  );
}
