"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import salonIcon from "at/public/logo.png";
import spaIcon from "at/public/logo.png";
import nailsIcon from "at/public/logo.png";
import massageIcon from "at/public/logo.png";

export default function AnimatedLiveData() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const liveData = [
    {
      type: "salon",
      text: "A***a zarezerwowała <span class='text-blue-600 font-bold'>strzyżenie damskie</span>",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "M***k zarezerwował <span class='text-blue-600 font-bold'>masaż relaksacyjny</span>",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "K***a umówiła się na <span class='text-blue-600 font-bold'>manicure hybrydowy</span>",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "P***r zapisał się na <span class='text-blue-600 font-bold'>masaż sportowy</span>",
      image: massageIcon,
      icon: "🏃",
    },
    {
      type: "salon",
      text: "<span class='text-blue-600 font-bold'>5 min</span> temu E***a zarezerwowała <span class='text-blue-600 font-bold'>koloryzację</span> ",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "<span class='text-blue-600 font-bold'>10 min</span> temu J***b umówił się na <span class='text-blue-600 font-bold'>zabieg na twarz</span> ",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "<span class='text-blue-600 font-bold'>15 min</span> temu Z***a zarezerwowała <span class='text-blue-600 font-bold'>pedicure</span> ",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "<span class='text-blue-600 font-bold'>20 min</span> temu T***m zapisał się na <span class='text-blue-600 font-bold'>masaż klasyczny</span> ",
      image: massageIcon,
      icon: "🏃",
    },
    {
      type: "salon",
      text: "<span class='text-blue-600 font-bold'>30 min</span> temu W***a umówiła się na <span class='text-blue-600 font-bold'>modelowanie</span> ",
      image: salonIcon,
      icon: "✂️",
    },
    {
      type: "spa",
      text: "<span class='text-blue-600 font-bold'>1h</span> temu L***k zarezerwował <span class='text-blue-600 font-bold'>rytuał spa</span> ",
      image: spaIcon,
      icon: "💆",
    },
    {
      type: "nails",
      text: "<span class='text-blue-600 font-bold'>2h</span> temu O***a zapisała się na <span class='text-blue-600 font-bold'>przedłużanie paznokci</span> ",
      image: nailsIcon,
      icon: "💅",
    },
    {
      type: "massage",
      text: "<span class='text-blue-600 font-bold'>3h</span> temu R***z umówił się na <span class='text-blue-600 font-bold'>masaż leczniczy</span> ",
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
              className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-white)] border border-[var(--color-light-gray)]/50 h-12"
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
