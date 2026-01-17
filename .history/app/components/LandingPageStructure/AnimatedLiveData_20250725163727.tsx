"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import salonIcon from "../../public/liveDataImages/salon.webp";
import spaIcon from "../../public/liveDataImages/spa.webp";
import nailsIcon from "../../public/liveDataImages/nails.webp";
import massageIcon from "../../public/liveDataImages/massage.webp";

export default function AnimatedLiveData() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const liveData = [
    {
      type: "salon",
      text: "A***a zarezerwowała <span class='text-[#fb7700] font-bold'>strzyżenie damskie</span>",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "M***k zarezerwował <span class='text-[#fb7700] font-bold'>masaż relaksacyjny</span>",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "K***a umówiła się na <span class='text-[#fb7700] font-bold'>manicure hybrydowy</span>",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "P***r zapisał się na <span class='text-[#fb7700] font-bold'>masaż sportowy</span>",
      image: massageIcon,
      icon: "🏃",
    },
    {
      type: "salon",
      text: "E***a zarezerwowała <span class='text-[#fb7700] font-bold'>koloryzację</span> <span class='text-[#fb7700] font-bold'>5min</span> temu",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "J***b umówił się na <span class='text-[#fb7700] font-bold'>zabieg na twarz</span> <span class='text-[#fb7700] font-bold'>10min</span> temu",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "Z***a zarezerwowała <span class='text-[#fb7700] font-bold'>pedicure</span> <span class='text-[#fb7700] font-bold'>15min</span> temu",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "T***m zapisał się na <span class='text-[#fb7700] font-bold'>masaż klasyczny</span> <span class='text-[#fb7700] font-bold'>20min</span> temu",
      image: massageIcon,
      icon: "🏃",
    },
    {
      type: "salon",
      text: "W***a umówiła się na <span class='text-[#fb7700] font-bold'>modelowanie</span> <span class='text-[#fb7700] font-bold'>30min</span> temu",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "L***k zarezerwował <span class='text-[#fb7700] font-bold'>rytuał spa</span> <span class='text-[#fb7700] font-bold'>1h</span> temu",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "O***a zapisała się na <span class='text-[#fb7700] font-bold'>przedłużanie paznokci</span> <span class='text-[#fb7700] font-bold'>2h</span> temu",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "R***z umówił się na <span class='text-[#fb7700] font-bold'>masaż leczniczy</span> <span class='text-[#fb7700] font-bold'>3h</span> temu",
      image: massageIcon,
      icon: "🏃",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % liveData.length);
    }, 3000); // 3 second pause

    return () => clearInterval(interval);
  }, [liveData.length]);

  const getCurrentItem = () => liveData[currentIndex];

  return (
    <div className="w-max max-w-full mx-auto bg-[var(--color-white)] rounded-lg">
      <div className="relative h-12 overflow-hidden">
        <div
          className="transition-all duration-500 ease-in-out"
          style={{
            transform: `translateY(-${currentIndex * 48}px)`,
          }}
        >
          {liveData.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-white)] border border-[var(--color-light-gray)] h-12"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-auto rounded-lg flex items-center justify-center ">
                  <Image
                    src={item.image}
                    alt={item.type}
                    width={100}
                    height={100}
                    className={`rounded-sm w-8`}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className="text-sm text-[var(--color-black)] font-medium"
                    dangerouslySetInnerHTML={{ __html: item.text }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
