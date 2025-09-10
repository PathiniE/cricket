import Image from "next/image";

interface BatsmanStats {
  matches: number;
  runs: number;
  average: number;
  strikeRate: number;
  fifties: number;
  hundreds: number;
  best: number;
}

interface BowlerStats {
  matches: number;
  wickets: number;
  average: number;
  economy: number;
  best: string;
}

interface Player {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  image: string;
  type: "batsman" | "bowler";
  batsmanStats?: BatsmanStats;
  bowlerStats?: BowlerStats;
}

interface TeamLogo {
  image: string;
  name: string;
}

interface PlayerProfileProps {
  player: Player;
  teamLogo: TeamLogo;
  backgroundColor?: string;
  gradient?: string;
  playerCardBackground?: string;
  statCardBackground?: string;
  statCardTextColor?: string;
  playerNameColor?: string;
  careerTextColor?: string;
  leftGradient?: string;
  rightGradient?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

export default function PlayerProfile({
  player = {
    id: "1",
    firstName: "KUSAL",
    lastName: "MENDIS",
    name: "KUSAL MENDIS",
    image: "/cricket-player-in-yellow-blue-uniform-arms-crossed.jpg",
    type: "batsman",
    batsmanStats: {
      matches: 38,
      runs: 1432,
      average: 49.38,
      strikeRate: 82.73,
      fifties: 5,
      hundreds: 4,
      best: 170,
    },
  },
  teamLogo = {
    image: "/sri-lanka-cricket-team-logo.jpg",
    name: "Sri Lanka Cricket",
  },
  backgroundColor = "#003B99",
  gradient = "linear-gradient(0deg, #003B99, #003B99)",
  leftGradient = "linear-gradient(90deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  rightGradient = "linear-gradient(270deg, rgba(255, 228, 1, 0.52) 0%, rgba(255, 228, 1, 0) 100%)",
  playerCardBackground = "rgba(255, 255, 255, 0.1)",
  statCardBackground = "#FFD700",
  statCardTextColor = "#1e40af",
  playerNameColor = "#ffffff",
  careerTextColor = "#e5e7eb",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
}: PlayerProfileProps) {
  const renderBatsmanStats = (stats: BatsmanStats) => (
    <>
      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]  "
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          MATCHES
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.matches}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          RUNS
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.runs}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          AVERAGE
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.average}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          STRIKE RATE
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.strikeRate}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          50s / 100s
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.fifties}/{stats.hundreds}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          BEST
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.best}
        </div>
      </div>
    </>
  );

  const renderBowlerStats = (stats: BowlerStats) => (
    <>
      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          MATCHES
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.matches}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          WICKETS
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.wickets}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          AVERAGE
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.average}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 mb-3 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          ECONOMY
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.economy}
        </div>
      </div>

      <div
        className="rounded-lg p-4 lg:p-6 min-w-[250px] 2xl:min-w-[300px] xl:min-w-[200px]"
        style={{ backgroundColor: statCardBackground }}
      >
        <div
          className="text-xl font-bold mb-1"
          style={{ color: statCardTextColor }}
        >
          BEST
        </div>
        <div
          className="text-2xl md:text-3xl font-bold"
          style={{ color: statCardTextColor }}
        >
          {stats.best}
        </div>
      </div>
    </>
  );

  return (
    <div
      className="min-h-screen w-full relative overflow-hidden"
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

      {/* Left Half - Player Image */}
      <div className="w-1/2 absolute left-0 bottom-0 top-0 2xl:h-[1300px] xl:h-[900px]">
        <Image
          src={player.image}
          alt={player.name}
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Right Half - Team Logo and Player Info */}
      <div className="absolute right-0 h-full w-1/2  flex z-50 flex-col">
        {/* Team Logo Section */}
        <div className="flex-1 flex items-center justify-center mt-28">
          <Image
            src={teamLogo.image}
            alt={teamLogo.name}
            width={80}
            height={80}
            className="object-contain mx-auto w-16 h-16 lg:w-[120px] lg:h-[120px] xl:w-[200px] xl:h-[200px] 2xl:w-[300px] 2xl:h-[300px]"
          />
        </div>

        {/* Player Info Section */}
        <div className="flex-1 flex flex-col text-center">
          <h1
            className="text-4xl xl:text-7xl  2xl:text-8xl font-bold mb-4"
            style={{ color: playerNameColor }}
          >
            <div>{player.firstName}</div>
            <div>{player.lastName}</div>
          </h1>
          <p
            className="text-xl lg:text-2xl 2xl:text-4xl font-medium"
            style={{ color: careerTextColor }}
          >
            ODI CAREER
          </p>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center   justify-center z-20">
        <div className="flex flex-col max-w-[300px] xl:max-w-[250px] 2xl:max-w-[200px] xl:space-y-2 space-y-3">
          {player.type === "batsman" &&
            player.batsmanStats &&
            renderBatsmanStats(player.batsmanStats)}
          {player.type === "bowler" &&
            player.bowlerStats &&
            renderBowlerStats(player.bowlerStats)}
        </div>
      </div>
    </div>
  );
}
