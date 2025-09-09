import React from "react";
import Image from "next/image";

interface SixComponentProps {
  backgroundColor?: string;
  gradient?: string;
  textColour?: string;
  numberColour?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  sixImage?: string;
}

export default function SixComponent({
  backgroundColor = "linear-gradient(135deg, #1a237e 0%, #3f51b5 50%, #5c6bc0 100%)",
  gradient = "linear-gradient(0deg, rgba(0,59,153,0.8), rgba(0,59,153,0.8))",
  textColour = "#FFE401",
  numberColour = "rgba(255, 215, 0, 0.15)",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  sixImage = "/images/4.png",
}: SixComponentProps) {
  return (
    <div
      className="min-h-screen w-full relative overflow-hidden flex items-center justify-center"
      style={{
        background: `${backgroundColor}`,
        backgroundBlendMode: "overlay",
      }}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${lightBgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "500px 300px",
        }}
      />

      {/* Large Background Number 6 Image - Lower Z-Index, Full Height */}
      <div 
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none 2xl:scale-150"
        style={{ zIndex: 1 }}
      >
        <Image
          src={sixImage}
          alt="Number 4"
          fill
          className="object-none"
          priority
        />
      </div>

      {/* Foreground SIX Text - Higher Z-Index */}
      <div 
        className="relative flex flex-col items-center justify-center text-center"
        style={{ zIndex: 10 }}
      >
        <h1
          className="text-6xl md:text-8xl lg:text-[12rem] xl:text-[20rem] font-bold tracking-wider drop-shadow-2xl"
          style={{ 
            color: textColour
          }}
        >
          FOUR
        </h1>
      </div>
    </div>
  );
}