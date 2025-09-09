import Image from "next/image";

interface Official {
  id: string;
  name: string;
  role: string;
  image: string;
}

interface MatchOfficialsProps {
  officials: {
    onFieldUmpires: Official[];
    tvUmpire: Official;
    reserveUmpire: Official;
    matchReferee: Official;
  };
  backgroundColor?: string;
  gradient?: string;
  officialCardBackground?: string;
  onFieldUmpiresCardBackground?: string;
  tvUmpireCardBackground?: string;
  reserveUmpireCardBackground?: string;
  matchRefereeCardBackground?: string;
  textColour?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

export default function MatchOfficials({
  officials = {
    onFieldUmpires: Array(2)
      .fill(null)
      .map((_, i) => ({
        id: `umpire-${i}`,
        name: "AHSAN RAZA",
        role: "ON FIELD UMPIRE",
        image: "/images/refree.png",
      })),
    tvUmpire: {
      id: "tv-umpire",
      name: "AHSAN RAZA",
      role: "TV UMPIRE",
      image: "/images/refree.png",
    },
    reserveUmpire: {
      id: "reserve-umpire",
      name: "AHSAN RAZA",
      role: "RESERVE UMPIRE",
      image: "/images/refree.png",
    },
    matchReferee: {
      id: "match-referee",
      name: "AHSAN RAZA",
      role: "MATCH REFEREE",
      image: "/images/refree.png",
    },
  },
  backgroundColor = "linear-gradient(360deg, #2B2E4A 0%, #666DB0 100%)",
  gradient = "linear-gradient(0deg, #003B99, #003B99)",
  officialCardBackground = "#FFD700",
  onFieldUmpiresCardBackground = "#FFFFFF",
  tvUmpireCardBackground = "#FFFFFF",
  reserveUmpireCardBackground = "#FFFFFF",
  matchRefereeCardBackground = "#FFFFFF",
  textColour = "#0052D4",
  lightBgPattern = "/backgrounds/light.png",
  darkBgPattern = "/backgrounds/dark.png",
}: MatchOfficialsProps) {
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
      <div className="flex items-center justify-center mb-12 md:mb-16">
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mx-8 text-center">
          MATCH OFFICIALS
        </h1>
        <div className="flex-1">
          <div className="h-1 bg-white"></div>
        </div>
      </div>

      {/* On Field Umpires */}
      <div className="mb-12 md:mb-16">
        <div className="flex justify-center mb-6">
          <div
            className="font-bold text-lg md:text-xl px-6 py-2 rounded-full"
            style={{
              backgroundColor: onFieldUmpiresCardBackground,
              color: textColour,
            }}
          >
            ON FIELD UMPIRES
          </div>
        </div>

        <div className="flex justify-center gap-8 md:gap-16 lg:gap-44">
          {officials.onFieldUmpires.map((official) => (
            <div key={official.id} className="flex flex-col items-center">
              <div
                className="aspect-square rounded-lg overflow-hidden mb-4"
                style={{ backgroundColor: officialCardBackground }}
              >
                <Image
                  src={officials.tvUmpire.image || "/placeholder.svg"}
                  alt={officials.tvUmpire.name}
                  width={200}
                  height={160}
                  className="object-cover"
                />
              </div>
              <div className="text-white text-lg md:text-xl font-bold text-center">
                {official.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Officials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* TV Umpire */}
        <div className="flex flex-col items-center">
          <div
            className="font-bold text-lg md:text-xl px-6 py-2 rounded-full mb-6"
            style={{
              backgroundColor: tvUmpireCardBackground,
              color: textColour,
            }}
          >
            TV UMPIRE
          </div>
          <div
            className="aspect-square rounded-lg overflow-hidden mb-4"
            style={{ backgroundColor: officialCardBackground }}
          >
            <Image
              src={officials.tvUmpire.image || "/placeholder.svg"}
              alt={officials.tvUmpire.name}
              width={200}
              height={160}
              className="object-cover"
            />
          </div>
          <div className="text-white text-lg md:text-xl font-bold text-center">
            {officials.tvUmpire.name}
          </div>
        </div>

        {/* Reserve Umpire */}
        <div className="flex flex-col items-center">
          <div
            className="font-bold text-lg md:text-xl px-6 py-2 rounded-full mb-6"
            style={{
              backgroundColor: reserveUmpireCardBackground,
              color: textColour,
            }}
          >
            RESERVE UMPIRE
          </div>
          <div
            className="aspect-square rounded-lg overflow-hidden mb-4"
            style={{ backgroundColor: officialCardBackground }}
          >
            <Image
              src={officials.reserveUmpire.image || "/placeholder.svg"}
              alt={officials.reserveUmpire.name}
              width={200}
              height={160}
              className="object-cover"
            />
          </div>
          <div className="text-white text-lg md:text-xl font-bold text-center">
            {officials.reserveUmpire.name}
          </div>
        </div>

        {/* Match Referee */}
        <div className="flex flex-col items-center">
          <div
            className="font-bold text-lg md:text-xl px-6 py-2 rounded-full mb-6"
            style={{
              backgroundColor: matchRefereeCardBackground,
              color: textColour,
            }}
          >
            MATCH REFEREE
          </div>
          <div
            className="aspect-square rounded-lg overflow-hidden mb-4"
            style={{ backgroundColor: officialCardBackground }}
          >
            <Image
              src={officials.matchReferee.image || "/placeholder.svg"}
              alt={officials.matchReferee.name}
              width={200}
              height={160}
              className="object-cover"
            />
          </div>
          <div className="text-white text-lg md:text-xl font-bold text-center">
            {officials.matchReferee.name}
          </div>
        </div>
      </div>
    </div>
  );
}
