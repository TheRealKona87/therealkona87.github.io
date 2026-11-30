(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    twitch: '<svg viewBox="0 0 24 24"><path d="M4.3 3 3 6.4v13.1h4.5V22h2.5l2.4-2.5h3.7l4.9-4.9V3H4.3zm14.9 10.8-2.8 2.8h-4.5L9.5 19v-2.4H5.8V4.8h13.4v9zM16.4 8v4.9h-1.7V8h1.7zm-4.5 0v4.9h-1.7V8h1.7z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
    kick: '<svg viewBox="0 0 24 24"><path d="M3 3h6v4h2V5h2V3h8v6h-2v2h-2v2h2v2h2v6h-8v-2h-2v-2H9v4H3z"/></svg>',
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
    $("player").innerHTML = src
      ? `<iframe src="${esc(src)}" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" title="${esc(p.label)} player"></iframe>`
      : `<div class="empty"><div>The ${esc(p.label)} player shows here when Kona is live.<br><br>${btn(p.url(), "Open " + p.label, key, p.color)}</div></div>`;
    $("player-hint").innerHTML = `Not loading? <a href="${esc(p.url())}" target="_blank" rel="noopener">Watch on ${esc(p.label)}</a>.`;
  }
  $("player-tabs").innerHTML = active
    .map((k) => `<button class="tab" role="tab" data-k="${k}" style="--c:${PLATFORMS[k].color}">${PLATFORMS[k].label}</button>`)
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
