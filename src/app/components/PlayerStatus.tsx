import Image from "next/image";

interface PlayerStatusProps {
  playerName: string;
  playerImage: string;
  playerType: "batsman" | "bowler";

  statNumber: string;
  statDescription: string;
  matchType: "ODI" | "T20" | "Test";

  backgroundColor?: string;
  gradient?: string;
  textColor?: string;
  statColor?: string;
  rightGradient?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

const PlayerStatus: React.FC<PlayerStatusProps> = ({
  playerName = "KUSAL MENDIS",
  playerImage = "/images/player_status_batsman.png",
  playerType = "batsman",
  statNumber = "100*",
  statDescription = "10TH ODI CENTURY",
  matchType = "ODI",
  backgroundColor = "#003B99",
  gradient = "linear-gradient(#2B2E4A, #666DB0)",
  rightGradient = "linear-gradient(270deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  textColor = "#ffffff",
  statColor = "#FFE401",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
}) => {
  return (
    <div
      className="min-h-screen w-full relative overflow-hidden flex"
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
        className={`absolute top-0 right-0 bottom-0 w-1/2`}
        style={{
          background: rightGradient,
        }}
      />

      {/* Left Side - Player Details (50%) */}
      <div className="w-1/2 flex flex-col mt-10 px-8 md:px-12 lg:px-16 relative z-10">
        {/* Player Name */}
        <h1
          className="text-4xl md:text-5xl lg:text-6xl xl:text-8xl 2xl:text-9xl font-bold"
          style={{
            color: textColor,
          }}
        >
          {playerName}
        </h1>

        {/* Statistic Number */}
        <div
          className="text-6xl md:text-7xl lg:text-8xl xl:text-[12rem] mt-32 2xl:mt-52 2xl:text-[18rem] font-bold"
          style={{
            color: statColor,
          }}
        >
          {statNumber}
        </div>

        {/* Statistic Description */}
        <p
          className="text-xl md:text-2xl lg:text-3xl xl:text-5xl font-bold"
          style={{
            color: textColor,
          }}
        >
          {statDescription}
        </p>
      </div>

      {/* Right Side - Player Image (50%) */}
      <div className="w-1/2 absolute right-0 bottom-0 top-0 2xl:h-[1300px] xl:h-[900px]">
        <Image
          src={playerImage}
          alt={playerName}
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  );
};

export default PlayerStatus;
