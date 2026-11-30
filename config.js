// ============================================================
//  KonaEightySeven — site settings
//  Everything on the page that Kona might want to change lives here.
//  Leave a value as "" to hide that button/section.
// ============================================================
window.SITE = {
  name: "KonaEightySeven",
  tagline: "World of Warcraft on Eldre'thalas — Mythic+, raiding with Apotheosis, and the occasional PvP brawl.",

  // ---- Channels -------------------------------------------------
  twitch:  { channel: "TheRealKona87" },               // twitch.tv/<channel>
  youtube: { handle: "TheRealKona87", channelId: "" }, // youtube.com/@<handle>; channelId (UC...) enables the live embed
  kick:    { channel: "TheRealKona87" },               // kick.com/<channel>

  // Which player shows first on the page: "twitch" | "youtube" | "kick"
  defaultPlayer: "twitch",

  // ---- Socials --------------------------------------------------
  discord: "",   // full invite link, e.g. "https://discord.gg/xxxx"
  extraLinks: [
    // { label: "X / Twitter", url: "https://x.com/..." },
  ],

  // ---- Schedule (times are US Central) -------------------------
  // day: 0=Sun 1=Mon ... 6=Sat. time: "19:30" (24h) or "" for "time TBA".
  timezone: "America/Chicago",
  schedule: [
    { day: 3, time: "", title: "Mythic+ night", note: "Pushing keys with Rocinante" },
    { day: 0, time: "", title: "Mythic+ night", note: "Pushing keys with SG-1" },
  ],

  // ---- WoW --------------------------------------------------------
  region: "us",
  realm: "eldrethalas",
  realmName: "Eldre'thalas",
  characters: [
    { name: "Kona",    role: "Guardian · Feral",        tag: "Main" },
    { name: "Diablõ",  role: "Vengeance · Havoc",       tag: "Main" },
    { name: "Cõrpses", role: "Blood · Frost · Unholy",  tag: "Raid tank" },
    { name: "Bõnes",   role: "Unholy",                  tag: "PvP" },
    { name: "Hõrns",   role: "Feral · Balance",         tag: "PvP" },
  ],

  guild: {
    name: "Apotheosis",
    blurb: "Heroic raiding guild on Eldre'thalas. Roster, boss strats, loot rules and more on the guild site.",
    url: "https://apotheosis-eldrethalas.github.io/Guild/",
  },
};
