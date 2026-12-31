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
  x:       { handle: "TheRealKona87" },                // x.com/<handle>; X can't be embedded, so its tab shows a "Watch on X" card

  // Which player shows first on the page: "twitch" | "youtube" | "kick" | "x"
  defaultPlayer: "twitch",

  // ---- Socials --------------------------------------------------
  discord: "",   // full invite link, e.g. "https://discord.gg/xxxx"
  extraLinks: [
    // Channels above (including X) are added automatically; put only other links here.
    // { label: "Instagram", url: "https://www.instagram.com/..." },
  ],

  // ---- Schedule (times are US Central) -------------------------
  // day: 0=Sun 1=Mon ... 6=Sat. time: "19:30" (24h, Central) or "" for "time TBA".
  // end: optional latest finish time (24h, Central); otherwise shows "until finished".
  timezone: "America/Chicago",
  schedule: [
    { day: 2, time: "19:00", end: "22:00", title: "Guild Raid", note: "Heroic raid night with Apotheosis" },
    { day: 3, time: "19:00", title: "Mythic+ night", note: "Pushing keys with Rocinante" },
    { day: 0, time: "07:00", title: "Mythic+ morning", note: "Pushing keys with SG-1" },
  ],

  // ---- WoW --------------------------------------------------------
  region: "us",
  realm: "eldrethalas",
  realmName: "Eldre'thalas",
  // group: "pve" (Player vs Environment) or "pvp" (Player vs Player)
  characters: [
    { name: "Kona",    role: "Guardian · Feral",        tag: "Main",      group: "pve" },
    { name: "Diablõ",  role: "Vengeance · Havoc",       tag: "Main",      group: "pve" },
    { name: "Cõrpses", role: "Blood · Frost · Unholy",  tag: "Raid tank", group: "pve" },
    { name: "Bõnes",   role: "Unholy",                  tag: "PvP",       group: "pvp" },
    { name: "Hõrns",   role: "Feral · Balance",         tag: "PvP",       group: "pvp" },
  ],

  // PvP ratings come from the WoW tracker hub's web app (Solo Shuffle current + season high).
  pvpFeed: "https://script.google.com/macros/s/AKfycbwqXMIlBNvm2qwm2Z4OZ8MWIKvVvo3W4iAeCnAdRGR8VCrZ-nQfUS1Pb1sId9cUxZYR/exec?page=pvp",

  guild: {
    name: "Apotheosis",
    blurb: "Heroic raiding guild on Eldre'thalas. Roster, boss strats, loot rules and more on the guild site.",
    url: "https://apotheosis-eldrethalas.github.io/",
  },
};
