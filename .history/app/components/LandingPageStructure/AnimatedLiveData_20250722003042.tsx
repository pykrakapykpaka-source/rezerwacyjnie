"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import instagramIcon from "../../public/liveDataImages/instagram.webp";
import paypalIcon from "../../public/liveDataImages/paypal.webp";
import tiktokIcon from "../../public/liveDataImages/tik-tok.webp";
import youtubeIcon from "../../public/liveDataImages/youtube.webp";

export default function AnimatedLiveData() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const liveData = [
    {
      type: "paypal",
      text: "J***s earned <span class='text-[#fb7700] font-bold'>$3,175.17</span>",
      image: paypalIcon,
      icon: "💰",
    },
    {
      type: "youtube",
      text: "R***X invited <span class='text-[#fb7700] font-bold'>4210</span> people",
      image: youtubeIcon,
      icon: "👍",
    },
    {
      type: "tiktok",
      text: "c***m with <span class='text-[#fb7700] font-bold'>1306208</span> followers on TIKTOK joined affiliate",
      image: tiktokIcon,
      icon: "🎉",
    },
    {
      type: "paypal",
      text: "r***5 earned <span class='text-[#fb7700] font-bold'>$64,078.53</span>",
      image: paypalIcon,
      icon: "💰",
    },
    {
      type: "youtube",
      text: "S***o invited <span class='text-[#fb7700] font-bold'>1028</span> people",
      image: youtubeIcon,
      icon: "👍",
    },
    {
      type: "instagram",
      text: "j***a with <span class='text-[#fb7700] font-bold'>1390598</span> followers on INSTAGRAM joined affiliate",
      image: instagramIcon,
      icon: "🎉",
    },
    {
      type: "youtube",
      text: "5***1 invited <span class='text-[#fb7700] font-bold'>1</span> people <span class='text-[#fb7700] font-bold'>14mins</span> ago",
      image: youtubeIcon,
      icon: "👍",
    },
    {
      type: "youtube",
      text: "y***1 invited <span class='text-[#fb7700] font-bold'>1</span> people <span class='text-[#fb7700] font-bold'>5mins</span> ago",
      image: youtubeIcon,
      icon: "👍",
    },
    {
      type: "paypal",
      text: "d***n earned <span class='text-[#fb7700] font-bold'>$26</span> <span class='text-[#fb7700] font-bold'>3h</span> ago",
      image: paypalIcon,
      icon: "💰",
    },
    {
      type: "instagram",
      text: "L***a with <span class='text-[#fb7700] font-bold'>8739</span> followers joined affiliate <span class='text-[#fb7700] font-bold'>1h</span> ago",
      image: instagramIcon,
      icon: "🎉",
    },
    {
      type: "youtube",
      text: "A***v invited <span class='text-[#fb7700] font-bold'>1</span> people <span class='text-[#fb7700] font-bold'>2mins</span> ago",
      image: youtubeIcon,
      icon: "👍",
    },
    {
      type: "paypal",
      text: "O***z earned <span class='text-[#fb7700] font-bold'>$37.82</span> <span class='text-[#fb7700] font-bold'>22mins</span> ago",
      image: paypalIcon,
      icon: "💰",
    },
    {
      type: "instagram",
      text: "م***ة with <span class='text-[#fb7700] font-bold'>3415</span> followers joined affiliate <span class='text-[#fb7700] font-bold'>1h</span> ago",
      image: instagramIcon,
      icon: "🎉",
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
                    className={`rounded-sm ${
                      item.type === "paypal" ? "w-24" : "w-8"
                    }`}
                    onError={(e) => {
                      e.target.style.display = "none";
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
