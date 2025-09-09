import Image from "next/image";

interface Player {
  id: string;
  name: string;
  position: string;
  image: string;
}

interface TeamLineupProps {
  teamName: string;
  teamLogo: string;

  player1: Player;
  player2: Player;
  player3: Player;
  player4: Player;
  player5: Player;
  player6: Player;
  player7: Player;
  player8: Player;
  player9: Player;
  player10: Player;
  player11: Player;

  backgroundColor?: string;
  gradient?: string;
  playerCardBackground?: string;
  textColour?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

export default function TeamLineup({
  teamName = "SRI LANKA",
  teamLogo = "/images/sri_lankan_cricket_logo.png",
  player1 = {
    id: "player-1",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player2 = {
    id: "player-2",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player3 = {
    id: "player-3",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player4 = {
    id: "player-4",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player5 = {
    id: "player-5",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player6 = {
    id: "player-6",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player7 = {
    id: "player-7",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player8 = {
    id: "player-8",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player9 = {
    id: "player-9",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player10 = {
    id: "player-10",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  player11 = {
    id: "player-11",
    name: "BKG MENDIS",
    position: "BATTER",
    image: "/images/player.png",
  },
  backgroundColor = "linear-gradient(360deg, #2B2E4A 0%, #666DB0 100%)",
  gradient = "linear-gradient(0deg, #003B99, #003B99)",
  playerCardBackground = "#ffffff",
  textColour = "#0052D4",
  lightBgPattern = "/images/dot-pattern-light.png",
  darkBgPattern = "/images/plus-pattern-dark.png",
}: TeamLineupProps) {
  return (
    <div
      className="min-h-screen w-full p-4 md:p-8 relative overflow-hidden"
      style={{
        background: `${backgroundColor}, ${gradient}`,
        backgroundBlendMode: "overlay",
      }}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${lightBgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "800px 500px",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 md:mb-12">
        <div className="flex items-center gap-4">
          <Image
            src={teamLogo || "/placeholder.svg"}
            alt="Team Logo"
            width={60}
            height={60}
            className="w-12 h-12 md:w-16 md:h-16"
          />
        </div>

        <div className="flex-1 mx-8">
          <div className="h-1 bg-white"></div>
        </div>

        <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold tracking-wider">
          {teamName}
        </h1>
      </div>

      {/* Players Grid */}
      {/* First Row - 6 Players */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mb-4">
        {[player1, player2, player3, player4, player5, player6].map(
          (player) => (
            <div key={player.id} className="flex flex-col items-center">
              {/* Player Image */}
              <div
                className="w-full aspect-square max-w-48 rounded-lg overflow-hidden mb-2"
                style={{ backgroundColor: playerCardBackground }}
              >
                <Image
                  src={player.image || "/placeholder.svg"}
                  alt={player.name}
                  width={200}
                  height={200}
                  className="object-cover"
                />
              </div>

              {/* Player Name */}
              <div
                className="bg-[#FFE401] font-bold text-sm md:text-lg px-3 py-2 rounded text-center w-full max-w-48"
                style={{
                  color: textColour,
                }}
              >
                {player.name}
              </div>

              {/* Player Position */}
              <div className="text-white text-xs md:text-sm font-semibold mt-1 text-center">
                {player.position}
              </div>
            </div>
          )
        )}
      </div>

      {/* Divider Line */}
      <div className="h-0.5 bg-white mb-4 lg:block hidden"></div>

      {/* Second Row - 5 Players */}

      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 max-w-5xl mb-4">
          {[player7, player8, player9, player10, player11].map((player) => (
            <div key={player.id} className="flex flex-col items-center">
              {/* Player Image */}
              <div
                className="w-full aspect-square max-w-48 rounded-lg overflow-hidden mb-2"
                style={{ backgroundColor: playerCardBackground }}
              >
                <Image
                  src={player.image || "/placeholder.svg"}
                  alt={player.name}
                  width={200}
                  height={200}
                  className="object-cover"
                />
              </div>

              {/* Player Name */}
              <div
                className="bg-[#FFE401] font-bold text-sm md:text-lg px-3 py-2 rounded text-center w-full max-w-48"
                style={{
                  color: textColour,
                }}
              >
                {player.name}
              </div>

              {/* Player Position */}
              <div className="text-white text-xs md:text-sm font-semibold mt-1 text-center">
                {player.position}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Border */}

      <div className="h-0.5 flex  bg-white"></div>
    </div>
  );
}
