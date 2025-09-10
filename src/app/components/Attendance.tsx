"use client";

import Image from "next/image";

interface AttendanceCardProps {
  title?: string;
  attendanceNumber?: string;
  team1Name?: string;
  team2Name?: string;
  team1Logo?: string;
  team2Logo?: string;
  backgroundColor?: string;
  gradient?: string;
  titleColor?: string;
  numberColor?: string;
  teamNameColor?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  backgroundImage?: string;
  bottomGradient?: string;
  bottomGradientHeight?: string;
  usePattern?: "light" | "dark";
}

export default function Attendance({
  title = "ATTENDANCE",
  attendanceNumber = "80 462",
  team1Name = "SRI LANKA",
  team2Name = "AUSTRALIA",
  team1Logo = "/images/sri_lankan_cricket_logo.png",
  team2Logo = "/images/australian_logo.png",
  backgroundColor = "#003B99",
  gradient = "linear-gradient(135deg, #2B2E4A 0%, #666DB0 100%)",
  titleColor = "#FFFFFF",
  numberColor = "#FFE401",
  teamNameColor = "#FFFFFF",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  backgroundImage = "/images/crowd.png",
  bottomGradient = "linear-gradient(0deg, rgba(255, 228, 1, 0.3) 0%, rgba(255, 228, 1, 0) 100%)",
  bottomGradientHeight = "h-1/3",
  usePattern = "dark",
}: AttendanceCardProps) {
  const patternUrl = usePattern === "light" ? lightBgPattern : darkBgPattern;

  return (
    <div
      className="min-h-screen w-full p-4 md:p-8 relative overflow-hidden"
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

      {/* Background Crowd Image */}
      <div
        className="absolute inset-0"
        
      >
        <Image
          src={backgroundImage}
          alt="Stadium crowd"
          fill
          className="object-contain object-bottom"
          priority
        />
      </div>

      {/* Bottom Gradient Overlay */}
      <div
        className={`absolute bottom-0 left-0 right-0 ${bottomGradientHeight}`}
        style={{
          background: bottomGradient,
        }}
      />

      {/* Content Container */}

      {/* Header */}
       <div className="flex items-center justify-center mb-12 md:mb-16">
          <div className="flex-1">
            <div className="h-1 bg-white"></div>
          </div>
          <h1
            className="text-white text-3xl md:text-4xl lg:text-7xl 2xl:text-9xl font-bold mx-8 text-center z-50"
            style={{ color: titleColor }}
          >
            {title}
          </h1>
          <div className="flex-1">
            <div className="h-1 bg-white"></div>
          </div>
        </div>

      {/* Main Content  */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-8 md:space-y-12">
        {/* Attendance Number */}
        <div className="flex items-center justify-center mt-14 2xl:mt-28 z-50">
          <h2
            className="text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem] 2xl:text-[20rem] font-bold leading-none"
            style={{
              color: numberColor
            }}
          >
            {attendanceNumber}
          </h2>
        </div>

        {/* Team Matchup */}
        <div className="flex items-center justify-center  space-x-4 md:space-x-8 lg:space-x-12">
          {/* Team 1 */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 relative">
              <Image
                src={team1Logo}
                alt={`${team1Name} logo`}
                fill
                className="object-contain"
              />
            </div>
            <span
              className="text-xl md:text-2xl lg:text-3xl font-bold"
              style={{
                color: teamNameColor
              }}
            >
              {team1Name}
            </span>
          </div>

          {/* VS */}
          <div
            className="text-lg md:text-xl lg:text-2xl font-bold px-3 py-1 rounded-full"
            style={{
              backgroundColor: numberColor,
              color: backgroundColor,
            }}
          >
            VS
          </div>

          {/* Team 2 */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <span
              className="text-xl md:text-2xl lg:text-3xl font-bold"
              style={{
                color: teamNameColor
              }}
            >
              {team2Name}
            </span>
            <div className="w-14 h-14 md:w-16 md:h-16 lg:w-24 lg:h-24 relative">
              <Image
                src={team2Logo}
                alt={`${team2Name} logo`}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
