interface ComparisonCardProps {
  backgroundColor?: string;
  gradient?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
  bottomGradient?: string;
  bottomGradientHeight?: string;
  textcolour?: string;

  // Team data
  team1: {
    abbreviation: string;
    score: string;
  };
  team2: {
    abbreviation: string;
    score: string;
  };

  // Match status
  matchStatus: string;
}

export default function Comparison({
  backgroundColor = "#003B99",
  gradient = "linear-gradient(#2B2E4A, #666DB0)",
  bottomGradient = "linear-gradient(0deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  bottomGradientHeight = "h-1/3",
  textcolour= "#FFE401",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
  team1 = {
    abbreviation: "SL",
    score: "121-5",
  },
  team2 = {
    abbreviation: "AUS",
    score: "197-5",
  },
  matchStatus = "AFTER 28.3 OVERS",
}: ComparisonCardProps) {
  return (
    <div
      className="min-h-screen w-full p-4 md:p-8 relative overflow-hidden"
      style={{
        background: `${backgroundColor}`,
        backgroundBlendMode: "overlay",
      }}
    >
      {/* Background Pattern  */}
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

      {/* Header */}
      <div className="flex items-center justify-center mb-12 md:mb-16">
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mx-8 text-center z-50">
          COMPARISON
        </h1>
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
      </div>

      {/* Main Content - Split Layout */}
      <div className="flex-1 flex flex-col justify-center px-4 md:px-8">
        {/* Teams Comparison - 50/50 Split */}
        <div className="grid grid-cols-2 gap-8  mb-16">
          {/* Team 1 - Left Side */}
          <div className="text-center relative">
            <h2 className="text-white text-6xl md:text-8xl lg:text-9xl xl:text-[14rem] 2xl:text-[20rem] font-bold mb-4 md:mb-8 z-50">
              {team1.abbreviation}
            </h2>
            <div className="text-5xl md:text-7xl lg:text-8xl  xl:text-[10rem] 2xl:text-[16rem] font-bold z-50" style={{ color: textcolour }}>
              {team1.score}
            </div>
          </div>

          {/* Team 2 - Right Side */}
          <div className="text-center relative">
            <h2 className="text-white text-6xl md:text-8xl lg:text-9xl xl:text-[14rem] 2xl:text-[20rem] font-bold mb-4 md:mb-8 z-50">
              {team2.abbreviation}
            </h2>
            <div className="text-5xl md:text-7xl lg:text-8xl  xl:text-[10rem] 2xl:text-[16rem] font-bold z-50" style={{ color: textcolour }}>
              {team2.score}
            </div>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="w-full px-4 md:px-8 z-50">
          <div className="bg-white rounded-2xl px-8 md:px-12 py-4 md:py-6 w-full">
            <p className="text-black text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center">
              {matchStatus}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
