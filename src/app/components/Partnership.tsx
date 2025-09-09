"use client";

import Image from "next/image";

interface PartnershipCardProps {
  title?: string;
  subtitle?: string;
  partnershipScore?: string;
  partnershipBalls?: string;
  extras?: string;
  player1Name?: string;
  player1Score?: string;
  player1Balls?: string;
  player1Image?: string;
  player2Name?: string;
  player2Score?: string;
  player2Balls?: string;
  player2Image?: string;
  backgroundColor?: string;
  gradient?: string;
  titleColor?: string;
  subtitleColor?: string;
  scoreColor?: string;
  bottomGradient?: string;
  bottomGradientHeight?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  usePattern?: "light" | "dark";
}

export default function Partnership({
  title = "PARTNERSHIP",
  subtitle = "1st WICKET PARTNERSHIP",
  partnershipScore = "360*",
  partnershipBalls = "300",
  extras = "5",
  player1Name = "KUSAL MENDIS",
  player1Score = "40",
  player1Balls = "23",
  player1Image = "/images/partnership_1.png",
  player2Name = "P NISSANKA",
  player2Score = "12",
  player2Balls = "13",
  player2Image = "/images/partnership_2.png",
  backgroundColor = "#003B99",
  gradient = "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e40af 100%)",
  titleColor = "#FFFFFF",
  subtitleColor = "#94A3B8",
  scoreColor = "#FFE401",
  bottomGradient = "linear-gradient(0deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  bottomGradientHeight = "h-1/3",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  usePattern = "dark",
}: PartnershipCardProps) {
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

      <div
        className={`absolute bottom-0 left-0 right-0 ${bottomGradientHeight}`}
        style={{
          background: bottomGradient,
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className=" ">
          <div className="flex items-center justify-center">
            <div className="flex-1">
              <div className="h-1 bg-white"></div>
            </div>
            <h1
              className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mx-8 text-center"
              style={{ color: titleColor }}
            >
              {title}
            </h1>
            <div className="flex-1">
              <div className="h-1 bg-white"></div>
            </div>
          </div>

          {/* Subtitle */}
          <div className="text-center mt-2">
            <p
              className="text-lg md:text-xl lg:text-2xl font-medium"
              style={{ color: subtitleColor }}
            >
              {subtitle}
            </p>
          </div>
        </div>

        {/* Main Content  */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-7xl grid grid-cols-3 2xl:gap-30 items-center">
            {/* Left - Player 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-32 h-48 md:w-48 md:h-72 lg:w-56 lg:h-80 xl:w-[800px] xl:h-[500px]">
                <Image
                  src={player2Image}
                  alt={player1Name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Player 1 Name */}
              <div className="bg-white rounded-lg px-20 py-2 mb-3 shadow-lg">
                <p className="text-blue-900 font-bold text-sm md:text-base lg:text-lg xl:text-2xl">
                  {player1Name}
                </p>
              </div>

              {/* Player 1 Score */}
              <p
                className="text-2xl md:text-3xl lg:text-4xl font-bold"
                style={{ color: titleColor }}
              >
                {player1Score} ({player1Balls})
              </p>
            </div>

            {/* Middle - Partnership Stats */}
            <div className="flex flex-col items-center text-center space-y-4 md:space-y-6">
              {/* Partnership Score */}
              <div
                className="text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] 2xl:text-[16rem] font-bold leading-none"
                style={{ color: scoreColor }}
              >
                {partnershipScore}
              </div>

              {/* Balls */}
              <div
                className="text-2xl md:text-3xl lg:text-8xl font-bold"
                style={{ color: scoreColor }}
              >
                {partnershipBalls}{" "}
                <span className="text-lg md:text-xl lg:text-4xl">BALLS</span>
              </div>

              {/* Extras */}
              <div
                className="text-xl md:text-2xl lg:text-3xl mt-20 font-bold"
                style={{ color: titleColor }}
              >
                EXTRAS {extras}
              </div>
            </div>

            {/* Right - Player 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-32 h-48 md:w-48 md:h-72 lg:w-56 lg:h-80 xl:w-[800px] xl:h-[500px]">
                <Image
                  src={player2Image}
                  alt={player2Name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Player 2 Name */}
              <div className="bg-white rounded-lg px-20 py-2 mb-3 shadow-lg">
                <p className="text-blue-900 font-bold text-sm md:text-base lg:text-lg xl:text-2xl">
                  {player2Name}
                </p>
              </div>

              {/* Player 2 Score */}
              <p
                className="text-2xl md:text-3xl lg:text-4xl font-bold"
                style={{ color: titleColor }}
              >
                {player2Score} ({player2Balls})
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
