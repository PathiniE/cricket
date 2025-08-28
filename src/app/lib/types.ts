// Base interfaces
export interface Player {
  id: string;
  name: string;
  position?: string;
  image?: string;
}

export interface Official {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Team {
  name: string;
  logo: string;
  players: Player[];
}

// Match Officials specific types
export interface MatchOfficials {
  onFieldUmpires: Official[];
  tvUmpire: Official;
  reserveUmpire: Official;
  matchReferee: Official;
}

// Styling/Theme interfaces
export interface ComponentTheme {
  backgroundColor?: string;
  gradient?: string;
  textColour?: string;
  lightBgPattern?: string;
  darkBgPattern?: string;
}

export interface MatchOfficialsTheme extends ComponentTheme {
  officialCardBackground?: string;
  onFieldUmpiresCardBackground?: string;
  tvUmpireCardBackground?: string;
  reserveUmpireCardBackground?: string;
  matchRefereeCardBackground?: string;
}

export interface TeamTheme extends ComponentTheme {
  playerCardBackground?: string;
}

// Component Props interfaces
export interface MatchOfficialsProps extends MatchOfficialsTheme {
  officials: MatchOfficials;
}

export interface TeamLineupProps extends TeamTheme {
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
}

export interface TeamsComparisonProps extends TeamTheme {
  team1: Team;
  team2: Team;
}

// Utility types for common patterns
export type PlayerPosition = 'BATTER' | 'BOWLER' | 'ALL-ROUNDER' | 'WICKET-KEEPER';

export type OfficialRole = 
  | 'ON FIELD UMPIRE' 
  | 'TV UMPIRE' 
  | 'RESERVE UMPIRE' 
  | 'MATCH REFEREE';

// Default values as constants
export const DEFAULT_THEME: ComponentTheme = {
  backgroundColor: "linear-gradient(360deg, #2B2E4A 0%, #666DB0 100%)",
  gradient: "linear-gradient(0deg, #003B99, #003B99)",
  textColour: "#0052D4",
  lightBgPattern: "/images/dot-pattern-light.png",
  darkBgPattern: "/images/plus-pattern-dark.png",
};

export const DEFAULT_PLAYER_CARD_BACKGROUND = "#ffffff";
export const DEFAULT_OFFICIAL_CARD_BACKGROUND = "#FFD700";

// Helper function types
export type PlayerArrayBuilder = (count: number, template: Partial<Player>) => Player[];
export type OfficialBuilder = (template: Partial<Official>) => Official;