import Image from "next/image";

interface Player {
  id: string;
  name: string;
}

interface Team {
  name: string;
  logo: string;
  players: Player[];
}

interface TeamsComparisonProps {
  team1: Team;
  team2: Team;
  backgroundColor?: string;
  gradient?: string;
  textColour?: string;
  playerCardBackground?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

export default function TeamsVS({
  team1 = {
    name: "SRI LANKA",
    logo: "/images/sri_lankan_cricket_logo.png",
    players: [
      { id: "sl-player-1", name: "BKG MENDIS" },
      { id: "sl-player-2", name: "BKG MENDIS" },
      { id: "sl-player-3", name: "BKG MENDIS" },
      { id: "sl-player-4", name: "BKG MENDIS" },
      { id: "sl-player-5", name: "BKG MENDIS" },
      { id: "sl-player-6", name: "BKG MENDIS" },
      { id: "sl-player-7", name: "BKG MENDIS" },
      { id: "sl-player-8", name: "BKG MENDIS" },
      { id: "sl-player-9", name: "BKG MENDIS" },
      { id: "sl-player-10", name: "BKG MENDIS" },
      { id: "sl-player-11", name: "BKG MENDIS" },
    ],
  },
  team2 = {
    name: "AUSTRALIA",
    logo: "/images/australian_logo.png",
    players: [
      { id: "aus-player-1", name: "BKG MENDIS" },
      { id: "aus-player-2", name: "BKG MENDIS" },
      { id: "aus-player-3", name: "BKG MENDIS" },
      { id: "aus-player-4", name: "BKG MENDIS" },
      { id: "aus-player-5", name: "BKG MENDIS" },
      { id: "aus-player-6", name: "BKG MENDIS" },
      { id: "aus-player-7", name: "BKG MENDIS" },
      { id: "aus-player-8", name: "BKG MENDIS" },
      { id: "aus-player-9", name: "BKG MENDIS" },
      { id: "aus-player-10", name: "BKG MENDIS" },
      { id: "aus-player-11", name: "BKG MENDIS" },
    ],
  },
  backgroundColor = "linear-gradient(360deg, #2B2E4A 0%, #666DB0 100%)",
  gradient = "linear-gradient(270deg, #00403F 0%, #004041 13.94%, #004044 26.44%, #003F54 46.63%, #003B99 100%)",
  playerCardBackground = "#ffffff",
  textColour = "#0052D4",
  lightBgPattern = "/images/dot-pattern-light.png",
  darkBgPattern = "/images/plus-pattern-dark.png",
}: TeamsComparisonProps) {
  return (
    <div
      className="min-h-screen w-full p-4 md:p-8 relative overflow-hidden"
      style={{
        background: `${backgroundColor}, ${gradient}`,
        backgroundBlendMode: "multiply",
      }}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${lightBgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 100px",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-center mb-8 md:mb-12">
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mx-8 text-center">
          TEAMS
        </h1>
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
      </div>

      {/* Teams Header */}
      <div className="flex items-center justify-center mb-8 md:mb-12">
        {/* Team 1 */}
        <div className="flex items-center gap-4 bg-white rounded-l-full px-10 py-3 flex-1">
          <h2 className="text-[#003B99] text-xl md:text-5xl font-bold">
            {team1.name}
          </h2>
          <div className="ml-auto p-1">
            <Image
              src={team1.logo || "/placeholder.svg"}
              alt={`${team1.name} Logo`}
              width={50}
              height={50}
              className="w-8 h-8 md:w-16 md:h-16"
            />
          </div>
        </div>

        {/* VS */}
        <div className="mx-2 md:mx-4 flex items-center">
          <span className="text-white text-2xl md:text-3xl font-bold">VS</span>
        </div>

        {/* Team 2 */}
        <div className="flex items-center gap-4 bg-white rounded-r-full px-10 py-3 flex-1">
          <div className="p-1">
            <Image
              src={team2.logo || "/placeholder.svg"}
              alt={`${team2.name} Logo`}
              width={50}
              height={50}
              className="w-8 h-8 md:w-16 md:h-16"
            />
          </div>
          <h2 className="text-[#003B99] text-xl md:text-5xl font-bold ml-auto">
            {team2.name}
          </h2>
        </div>
      </div>

      {/* Players Lists */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Team 1 Players */}
          <div className="space-y-2 w-96 md:w-[480px] 2xl:w-[700px]">
            {team1.players.map((player, index) => (
              <div
                key={player.id}
                className="flex items-center gap-3 p-3 rounded-sm"
                style={{ backgroundColor: playerCardBackground }}
              >
                <span
                  className="font-bold text-lg md:text-2xl flex-1"
                  style={{
                    color: textColour,
                  }}
                >
                  {player.name}
                </span>
                <Image
                  src="/images/ball.png"
                  alt="cricket ball"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
              </div>
            ))}
          </div>

          {/* Team 2 Players */}
          <div className="space-y-2 w-96 md:w-[480px] 2xl:w-[700px]">
            {team2.players.map((player, index) => (
              <div
                key={player.id}
                className="flex items-center gap-3 p-3 rounded-sm"
                style={{ backgroundColor: playerCardBackground }}
              >
                <span
                  className="font-bold text-lg md:text-2xl flex-1"
                  style={{
                    color: textColour,
                  }}
                >
                  {player.name}
                </span>
                <Image
                  src="/images/ball.png"
                  alt="cricket ball"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
