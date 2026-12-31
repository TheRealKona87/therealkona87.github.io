(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    // Platform brand marks: single-colour, each filling the same 24x24 box
    twitch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    kick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    discord: '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.5C.6 9.1-.3 13.7.1 18.2a19.8 19.8 0 0 0 6 3l1.3-2.1a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.8-3.6-13.8zM8.3 15.4c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm7.4 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 18.4a3.5 3.5 0 0 1-2.5-6l2.1-2.1 1.4 1.4-2.1 2.1a1.5 1.5 0 0 0 2.1 2.1l2.1-2.1 1.4 1.4-2.1 2.1a3.5 3.5 0 0 1-2.4 1.1zm7.4-4.7-1.4-1.4 2.1-2.1a1.5 1.5 0 0 0-2.1-2.1l-2.1 2.1L11 8.8l2.1-2.1a3.5 3.5 0 0 1 5 5z"/></svg>',
  };

  const PLATFORMS = {
    twitch: {
      label: "Twitch", color: "var(--twitch)",
      ok: () => !!S.twitch?.channel,
      url: () => `https://www.twitch.tv/${S.twitch.channel}`,
      embed: () => `https://player.twitch.tv/?channel=${encodeURIComponent(S.twitch.channel)}&parent=${location.hostname || "localhost"}&muted=true`,
    },
    youtube: {
      label: "YouTube", color: "var(--youtube)",
      ok: () => !!(S.youtube?.handle || S.youtube?.channelId),
      url: () => S.youtube.handle ? `https://www.youtube.com/@${S.youtube.handle}` : `https://www.youtube.com/channel/${S.youtube.channelId}`,
      embed: () => S.youtube.channelId ? `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(S.youtube.channelId)}&mute=1` : null,
    },
    kick: {
      label: "Kick", color: "var(--kick)",
      ok: () => !!S.kick?.channel,
      url: () => `https://kick.com/${S.kick.channel}`,
      embed: () => `https://player.kick.com/${encodeURIComponent(S.kick.channel)}?muted=true&autoplay=false`,
    },
    x: {
      label: "X", color: "var(--x)",
      ok: () => !!S.x?.handle,
      url: () => `https://x.com/${S.x.handle}`,
      linkOnly: true, // X has no live embed, so the player area shows a "Watch on X" card
      embed: () => null,
    },
  };
  const active = Object.keys(PLATFORMS).filter((k) => PLATFORMS[k].ok());

  // ---------- basics ----------
  document.title = `${S.name} — Live on ${active.map((k) => PLATFORMS[k].label).join(", ")}`;
  $("site-name").textContent = S.name;
  $("footer-name").textContent = S.name;
  $("tagline").textContent = S.tagline;

  const btn = (url, label, icon, color) =>
    `<a class="btn" style="--c:${color}" href="${esc(url)}" target="_blank" rel="noopener">${ICONS[icon] || ICONS.link}${esc(label)}</a>`;

  $("platform-links").innerHTML = active.map((k) => btn(PLATFORMS[k].url(), PLATFORMS[k].label, k, PLATFORMS[k].color)).join("");

  // ---------- player ----------
  function showPlayer(key) {
    const p = PLATFORMS[key];
    document.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.k === key));
    const src = p.embed();
    const note = p.linkOnly ? `${p.label} streams play on Kona's profile, not here.` : `The ${p.label} player shows here when Kona is live.`;
    // Replacing the contents removes the previous iframe, which stops its playback
    $("player").innerHTML = src
      ? `<iframe src="${esc(src)}" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" title="${esc(p.label)} player"></iframe>`
      : `<div class="empty"><div>${esc(note)}<br><br>${btn(p.url(), (p.linkOnly ? "Watch on " : "Open ") + p.label, key, p.color)}</div></div>`;
    $("player-hint").hidden = !!p.linkOnly;
    $("player-hint").innerHTML = `Not loading? <a href="${esc(p.url())}" target="_blank" rel="noopener">Watch on ${esc(p.label)}</a>.`;
  }
  $("player-tabs").innerHTML = active
    .map((k) => `<button class="tab" role="tab" data-k="${k}" style="--c:${PLATFORMS[k].color}">${ICONS[k]}${PLATFORMS[k].label}</button>`)
    .join("");
  $("player-tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) showPlayer(t.dataset.k); });
  let firstPlayer = active.includes(S.defaultPlayer) ? S.defaultPlayer : active[0];
  if (firstPlayer) showPlayer(firstPlayer); else $("watch").hidden = true;

  // ---------- live status ----------
  function setLive(platform, detail) {
    const el = $("status");
    el.classList.add("live");
    $("status-text").innerHTML = `LIVE on ${esc(PLATFORMS[platform].label)}${detail ? " — " + esc(detail) : ""}`;
    el.style.cursor = "pointer";
    el.onclick = () => { showPlayer(platform); $("watch").scrollIntoView({ behavior: "smooth" }); };
    if (platform !== firstPlayer) { firstPlayer = platform; showPlayer(platform); }
  }
  async function checkLive() {
    let live = false;
    if (S.twitch?.channel) {
      try {
        const ch = encodeURIComponent(S.twitch.channel);
        const up = (await (await fetch(`https://decapi.me/twitch/uptime/${ch}`)).text()).trim();
        if (up && !/offline|not found|error/i.test(up)) {
          live = true;
          let game = "";
          try { game = (await (await fetch(`https://decapi.me/twitch/game/${ch}`)).text()).trim(); } catch {}
          setLive("twitch", game && !/error|not found/i.test(game) ? game : `up ${up}`);
        }
      } catch {}
    }
    if (!live && S.kick?.channel) {
      try {
        const r = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(S.kick.channel)}`);
        const j = await r.json();
        if (j?.livestream?.is_live) { live = true; setLive("kick", j.livestream.categories?.[0]?.name || ""); }
      } catch {}
    }
    if (!live) {
      $("status").classList.remove("live");
      $("status-text").textContent = nextStreamText() || "Offline right now — follow to catch the next stream";
    }
  }

  // ---------- schedule ----------
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const tz = S.timezone || "America/Chicago";

  // Wall-clock time in `tz` -> real Date
  function zoned(y, m, d, hh, mm) {
    const guess = Date.UTC(y, m, d, hh, mm);
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(new Date(guess)).reduce((o, p) => (o[p.type] = p.value, o), {});
    const asTz = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
    return new Date(guess - (asTz - guess));
  }
  function todayInTz() {
    const p = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", weekday: "short" })
      .formatToParts(new Date()).reduce((o, x) => (o[x.type] = x.value, o), {});
    return { y: +p.year, m: +p.month - 1, d: +p.day, dow: DAYS.indexOf(p.weekday) };
  }
  function upcoming() {
    const t = todayInTz();
    return (S.schedule || []).map((s) => {
      const ahead = (s.day - t.dow + 7) % 7;
      const [hh, mm] = (s.time || "").split(":").map(Number);
      const base = new Date(Date.UTC(t.y, t.m, t.d + ahead));
      const start = s.time ? zoned(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), hh, mm || 0) : null;
      let end = null;
      if (s.time && s.end) {
        const [eh, em] = s.end.split(":").map(Number);
        end = zoned(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + (eh < hh ? 1 : 0), eh, em || 0);
      }
      return { ...s, ahead, start, end };
    }).sort((a, b) => a.ahead - b.ahead || (a.start && b.start ? a.start - b.start : 0));
  }
  const fmtTime = (d, zone) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", timeZone: zone });
  const zoneAbbr = (d, zone) => new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "short" }).formatToParts(d).find((p) => p.type === "timeZoneName")?.value || "";

  function nextStreamText() {
    const n = upcoming()[0];
    if (!n) return "";
    const when = n.ahead === 0 ? "tonight" : n.ahead === 1 ? "tomorrow" : DAYS[n.day];
    return `Offline — next stream ${when}${n.start ? " at " + fmtTime(n.start) : ""}: ${n.title}`;
  }

  function renderSchedule() {
    const list = upcoming();
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    $("tz-note").textContent = localTz === tz ? "Central Time" : "Shown in your local time";
    $("sched-list").innerHTML = list.length
      ? list.map((s) => {
          let when = '<span class="note">Time TBA</span>';
          if (s.start) {
            when = `${fmtTime(s.start)} ${zoneAbbr(s.start)}`;
            if (localTz !== tz) when += `<small>${fmtTime(s.start, tz)} ${zoneAbbr(s.start, tz)}</small>`;
            when += `<small>until finished${s.end ? ` · latest ${fmtTime(s.end)}` : ""}</small>`;
          }
          return `<li class="${s.ahead === 0 ? "today" : ""}">
            <span class="day">${s.ahead === 0 ? "Today" : DAYS[s.day]}</span>
            <span><div class="what">${esc(s.title)}</div>${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}</span>
            <span class="when">${when}</span></li>`;
        }).join("")
      : '<li class="empty">Schedule coming soon.</li>';
  }

  // ---------- community ----------
  const socials = [];
  active.forEach((k) => socials.push(btn(PLATFORMS[k].url(), PLATFORMS[k].label, k, PLATFORMS[k].color)));
  if (S.discord) socials.unshift(btn(S.discord, "Join the Discord", "discord", "var(--discord)"));
  (S.extraLinks || []).forEach((l) => l.url && socials.push(btn(l.url, l.label, "link", "var(--gold)")));
  $("socials").innerHTML = socials.join("");

  if (S.guild?.url) {
    $("guild").href = S.guild.url;
    $("guild-name").textContent = `<${S.guild.name}>`;
    $("guild-blurb").textContent = S.guild.blurb;
  } else $("guild").hidden = true;

  // ---------- characters (Raider.IO) ----------
  const CLASS_COLORS = {
    "Death Knight": "#C41E3A", "Demon Hunter": "#A330C9", Druid: "#FF7C0A", Evoker: "#33937F", Hunter: "#AAD372",
    Mage: "#3FC7EB", Monk: "#00FF98", Paladin: "#F48CBA", Priest: "#FFFFFF", Rogue: "#FFF468", Shaman: "#0070DD",
    Warlock: "#8788EE", Warrior: "#C69B6D",
  };
  $("realm-note").textContent = `${S.realmName} · ${String(S.region).toUpperCase()}`;

  function charCard(c, data) {
    const cls = data?.class;
    const color = CLASS_COLORS[cls] || "var(--gold)";
    const url = data?.profile_url || `https://raider.io/characters/${S.region}/${S.realm}/${encodeURIComponent(c.name)}`;
    const ilvl = data?.gear?.item_level_equipped;
    const score = data?.mythic_plus_scores_by_season?.[0]?.scores?.all;
    const isPvp = c.group === "pvp";
    const num = (v) => { const n = parseFloat(String(v ?? "").replace(/,/g, "")); return n > 0 ? Math.round(n).toLocaleString() : ""; };
    const sh = isPvp ? (pvpMap[c.name] || []).find((b) => /shuffle/i.test(b.bracket)) : null;
    const stat2 = isPvp
      ? `<b>${num(sh?.rating) || "—"}</b><span>Shuffle${num(sh?.high) ? ` · high ${num(sh.high)}` : ""}</span>`
      : `<b>${score ? Math.round(score).toLocaleString() : "—"}</b><span>M+ score</span>`;
    const img = data?.thumbnail_url ? `<img src="${esc(data.thumbnail_url)}" alt="" loading="lazy">` : `<div class="ph">${esc(c.name[0])}</div>`;
    return `<a class="char" style="--cc:${color}" href="${esc(url)}" target="_blank" rel="noopener">
      ${c.tag ? `<span class="char-tag">${esc(c.tag)}</span>` : ""}
      <div class="char-top">${img}<div>
        <div class="char-name">${esc(data?.name || c.name)}</div>
        <div class="char-class">${data ? esc(`${data.race || ""} ${cls || ""}`.trim()) : "Loading…"}</div>
      </div></div>
      <div class="char-stats">
        <div><b>${ilvl ? Math.round(ilvl) : "—"}</b><span>Item level</span></div>
        <div>${stat2}</div>
      </div>
      <div class="char-role">${esc(c.role || data?.active_spec_name || "")}</div>
    </a>`;
  }
  const GROUPS = [
    { key: "pve", title: "Player vs Environment" },
    { key: "pvp", title: "Player vs Player" },
  ];
  function renderChars(map) {
    const chars = S.characters || [];
    $("char-list").innerHTML = GROUPS.map((g) => {
      const list = chars.filter((c) => (c.group || "pve") === g.key);
      if (!list.length) return "";
      return `<div class="char-group"><h3>${g.title}</h3><div class="chars">${list.map((c) => charCard(c, map[c.name])).join("")}</div></div>`;
    }).join("");
  }

  const pvpMap = {};
  async function loadPvp(map) {
    if (!S.pvpFeed) return;
    try {
      const j = await (await fetch(S.pvpFeed, { cache: "no-store" })).json();
      (j.characters || []).forEach((c) => { if (c.pvp && c.brackets) pvpMap[c.name] = c.brackets; });
      renderChars(map);
    } catch {}
  }
  async function loadChars() {
    const map = {};
    renderChars(map);
    loadPvp(map);
    await Promise.all((S.characters || []).map(async (c) => {
      try {
        const u = `https://raider.io/api/v1/characters/profile?region=${S.region}&realm=${S.realm}&name=${encodeURIComponent(c.name)}&fields=gear,mythic_plus_scores_by_season:current`;
        const r = await fetch(u);
        if (r.ok) map[c.name] = await r.json();
      } catch {}
    }));
    renderChars(map);
    document.querySelectorAll(".char-class").forEach((el) => { if (el.textContent === "Loading…") el.textContent = ""; });
  }

  renderSchedule();
  checkLive();
  loadChars();
  setInterval(checkLive, 120000);
})();
