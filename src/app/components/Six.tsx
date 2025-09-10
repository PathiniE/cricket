import React from "react";
import Image from "next/image";

interface SixComponentProps {
  backgroundColor?: string;
  gradient?: string;
  textColour?: string;
  numberColour?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  leftGradient?: string;
  rightGradient?: string;
  gradientHeight?: string;
  fourImage?: string;
}

export default function SixComponent({
  backgroundColor = "#003B99",
  gradient = "linear-gradient(#2B2E4A, #666DB0)",
  textColour = "#FFE401",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  leftGradient = "linear-gradient(90deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  rightGradient = "linear-gradient(270deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  fourImage = "/images/6.png",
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
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${darkBgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "800px 500px",
        }}
      />

      <div
        className={`absolute top-0 left-0 bottom-0 w-1/3`}
        style={{
          background: leftGradient,
        }}
      />

      <div
        className={`absolute top-0 right-0 bottom-0 w-1/3`}
        style={{
          background: rightGradient,
        }}
      />

      
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none 2xl:scale-100"
        style={{ zIndex: 1 }}
      >
        <Image
          src={fourImage}
          alt="Number 4"
          fill
          className="object-none"
          priority
        />
      </div>

      
      <div
        className="relative flex flex-col items-center justify-center text-center"
        style={{ zIndex: 10 }}
      >
        <h1
          className="text-6xl md:text-8xl lg:text-[12rem] xl:text-[20rem] font-bold tracking-wider drop-shadow-2xl"
          style={{
            color: textColour,
          }}
        >
          SIX
        </h1>
      </div>
    </div>
  );
}
