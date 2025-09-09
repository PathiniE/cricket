"use client";

import Image from "next/image";

interface RecordAlertCardProps {
  type: "batsman" | "bowler"; 
  title?: string;
  content?: string;
  backgroundColor?: string;
  gradient?: string;
  titleColor?: string;
  contentColor?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  Image1?: string;
  Image2?: string;
  bottomGradient?: string;
  bottomGradientHeight?: string;
  usePattern?: "light" | "dark";
}

export default function RecordAlert({
  type,
  title = "RECORD ALERT",
  content = "Nissanka is fastest Sri Lankan batsman (90 innings) to score 2000 runs.",
  backgroundColor = "#003B99",
  gradient = "linear-gradient(#2B2E4A, #666DB0)",
  titleColor = "#FFE401",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  bottomGradient = "linear-gradient(0deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  bottomGradientHeight = "h-1/3",
  Image1,
  Image2,
  usePattern = "light",
}: RecordAlertCardProps) {
  const patternUrl = usePattern === "light" ? lightBgPattern : darkBgPattern;

  // Set default images based on type if not provided
  const defaultImage1 = type === "batsman" 
    ? "/images/do-u-know-1.png" 
    : "/images/record_alert_bowler_1.png";
  
  const defaultImage2 = type === "batsman" 
    ? "/images/do-u-know-2.png" 
    : "/images/record_alert_bowler_2.png";

  const finalImage1 = Image1 || defaultImage1;
  const finalImage2 = Image2 || defaultImage2;

  // Different positioning for batsman vs bowler
  const image1ContainerClass = type === "batsman" 
    ? "absolute inset-0 flex items-end justify-end mt-28"
    : "absolute inset-0 flex items-start justify-start";

  const image2ContainerClass = type === "batsman"
    ? "absolute inset-0 flex items-start justify-start mt-20"
    : "absolute inset-0 flex items-end justify-end mt-28 2xl:mt-72";

  return (
    <>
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
        
        {/* Image 1 */}
        <div
          className={image1ContainerClass}
          style={{ zIndex: 1 }}
        >
          <Image
            src={finalImage1}
            alt="player"
            fill
            className={type === "batsman" 
              ? "object-contain object-right-bottom" 
              : "object-contain object-left-bottom"
            }
            priority
          />
        </div>
        
        {/* Image 2 */}
        <div
          className={image2ContainerClass}
          style={{ zIndex: 1 }}
        >
          <Image
            src={finalImage2}
            alt="player"
            fill
            className={type === "batsman" 
              ? "object-contain object-left-bottom" 
              : "object-contain object-right-bottom"
            }
            priority
          />
        </div>

        <div
          className={`absolute bottom-0 left-0 right-0 ${bottomGradientHeight}`}
          style={{
            background: bottomGradient,
          }}
        />

        {/* Header - positioned at top */}
        <div className="flex items-center justify-center mb-12 md:mb-16">
          <div className="flex-1">
            <div className={`h-1 bg-white ${type === "bowler" ? "z-50" : ""}`}></div>
          </div>
          <h1
            className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mx-8 text-center z-50"
            style={{ color: titleColor }}
          >
            {title}
          </h1>
          <div className="flex-1">
            <div className="h-1 bg-white"></div>
          </div>
        </div>

        {/* Main Content - centered in remaining space */}
        <div className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="px-4 md:px-8 text-center z-50">
            <p className="text-2xl md:text-3xl lg:text-6xl font-bold leading-tight text-balance whitespace-pre-line">
              {content}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}