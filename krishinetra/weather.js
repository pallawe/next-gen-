/* KrishiNetra weather + spraying time. Self-contained: no other file needed.
   Uses Open-Meteo (free, no API key). Works in English / Hindi / Kannada. */
(function () {
  const PLACE = { name: "Mysuru", lat: 12.2958, lon: 76.6394 }; // fallback if GPS denied
  const KEY = "kn_weather_cache";
  let lang = "en", data = null, place = PLACE;

  /* ---------- 1. TEXT ---------- */
  const W = {
    en: { loc: "en-IN", title: "Weather", spray: "Spraying conditions", ok: "Optimal", mid: "Moderate", bad: "Unfavourable",
      listen: "Listen", summary: "Summary", days: "Next 5 days", hours: "Best time to spray", now: "Now", today: "Today",
      how: "How is it calculated?", close: "Close", load: "Loading weather…", offline: "Offline: showing last saved forecast",
      none: "No forecast yet. Connect to the internet once.", rain: "Rain", wind: "Wind", dt: "Delta T (dryness of air)",
      rules: ["Delta T 2–8 °C is best. 0–2 or 8–10 is moderate. Above 10 is unfavourable.", "No rain is best. Under 0.1 mm is moderate. Above 0.1 mm will wash the spray off.", "Wind under 12 km/h is best. 12–25 is moderate. Above 25 drifts the spray."],
      trust: "Trust but verify. Use your own field experience first.",
      sum: (t, r, b) => `It is ${t}°C now. ${r}. ${b}` , rainDay: d => `Rain expected ${d}`, dry: "No rain in the next 5 days",
      best: h => `Best time to spray: ${h}`, nobest: "No good spraying time in the next 12 hours" },
    hi: { loc: "hi-IN", title: "मौसम", spray: "छिड़काव की स्थिति", ok: "उत्तम", mid: "ठीक-ठाक", bad: "प्रतिकूल",
      listen: "सुनें", summary: "सारांश", days: "अगले 5 दिन", hours: "छिड़काव का सही समय", now: "अभी", today: "आज",
      how: "यह कैसे निकाला जाता है?", close: "बंद करें", load: "मौसम लोड हो रहा है…", offline: "ऑफलाइन: पिछला सहेजा पूर्वानुमान दिख रहा है",
      none: "अभी पूर्वानुमान नहीं है। एक बार इंटरनेट जोड़ें।", rain: "बारिश", wind: "हवा", dt: "डेल्टा T (हवा की सूखापन)",
      rules: ["डेल्टा T 2–8 °C सबसे अच्छा। 0–2 या 8–10 ठीक-ठाक। 10 से ऊपर प्रतिकूल।", "बारिश नहीं तो सबसे अच्छा। 0.1 मिमी से कम ठीक-ठाक। 0.1 से ज़्यादा हो तो दवा धुल जाएगी।", "हवा 12 किमी/घंटा से कम सबसे अच्छी। 12–25 ठीक-ठाक। 25 से ऊपर दवा उड़ जाएगी।"],
      trust: "भरोसा करें, पर जाँच भी करें। पहले अपने खेत का अनुभव देखें।",
      sum: (t, r, b) => `अभी तापमान ${t}°C है। ${r}। ${b}`, rainDay: d => `बारिश की संभावना: ${d}`, dry: "अगले 5 दिन बारिश नहीं",
      best: h => `छिड़काव का सही समय: ${h}`, nobest: "अगले 12 घंटों में छिड़काव का अच्छा समय नहीं" },
    kn: { loc: "kn-IN", title: "ಹವಾಮಾನ", spray: "ಸಿಂಪಡಿಸುವ ಪರಿಸ್ಥಿತಿ", ok: "ಉತ್ತಮ", mid: "ಮಧ್ಯಮ", bad: "ಪ್ರತಿಕೂಲ",
      listen: "ಆಲಿಸಿ", summary: "ಸಾರಾಂಶ", days: "ಮುಂದಿನ 5 ದಿನ", hours: "ಸಿಂಪಡಿಸಲು ಉತ್ತಮ ಸಮಯ", now: "ಈಗ", today: "ಇಂದು",
      how: "ಇದನ್ನು ಹೇಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ?", close: "ಮುಚ್ಚಿ", load: "ಹವಾಮಾನ ಲೋಡ್ ಆಗುತ್ತಿದೆ…", offline: "ಆಫ್‌ಲೈನ್: ಕೊನೆಯ ಉಳಿಸಿದ ಮುನ್ಸೂಚನೆ ತೋರಿಸಲಾಗಿದೆ",
      none: "ಇನ್ನೂ ಮುನ್ಸೂಚನೆ ಇಲ್ಲ. ಒಮ್ಮೆ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕಿಸಿ.", rain: "ಮಳೆ", wind: "ಗಾಳಿ", dt: "ಡೆಲ್ಟಾ T (ಗಾಳಿಯ ಒಣತನ)",
      rules: ["ಡೆಲ್ಟಾ T 2–8 °C ಉತ್ತಮ. 0–2 ಅಥವಾ 8–10 ಮಧ್ಯಮ. 10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಪ್ರತಿಕೂಲ.", "ಮಳೆ ಇಲ್ಲದಿದ್ದರೆ ಉತ್ತಮ. 0.1 ಮಿ.ಮೀ ಕ್ಕಿಂತ ಕಡಿಮೆ ಮಧ್ಯಮ. 0.1 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಔಷಧಿ ತೊಳೆದು ಹೋಗುತ್ತದೆ.", "ಗಾಳಿ 12 ಕಿ.ಮೀ/ಗಂ ಕ್ಕಿಂತ ಕಡಿಮೆ ಉತ್ತಮ. 12–25 ಮಧ್ಯಮ. 25 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಔಷಧಿ ಹಾರಿ ಹೋಗುತ್ತದೆ."],
      trust: "ನಂಬಿ, ಆದರೆ ಪರಿಶೀಲಿಸಿ. ಮೊದಲು ನಿಮ್ಮ ಹೊಲದ ಅನುಭವ ನೋಡಿ.",
      sum: (t, r, b) => `ಈಗ ತಾಪಮಾನ ${t}°C ಇದೆ. ${r}. ${b}`, rainDay: d => `ಮಳೆ ನಿರೀಕ್ಷೆ: ${d}`, dry: "ಮುಂದಿನ 5 ದಿನ ಮಳೆ ಇಲ್ಲ",
      best: h => `ಸಿಂಪಡಿಸಲು ಉತ್ತಮ ಸಮಯ: ${h}`, nobest: "ಮುಂದಿನ 12 ಗಂಟೆಗಳಲ್ಲಿ ಉತ್ತಮ ಸಮಯ ಇಲ್ಲ" }
  };
  const t = () => W[lang] || W.en;

  /* ---------- 2. SCIENCE: rate each hour ---------- */
  function deltaT(T, RH) { // temp minus wet-bulb temp (Stull formula)
    const wb = T * Math.atan(0.151977 * Math.sqrt(RH + 8.313659)) + Math.atan(T + RH) - Math.atan(RH - 1.676331)
      + 0.00391838 * Math.pow(RH, 1.5) * Math.atan(0.023101 * RH) - 4.686035;
    return T - wb;
  }
  // 0 = optimal, 1 = moderate, 2 = unfavourable. Worst of the three wins.
  function rate(T, RH, rain, wind) {
    const d = deltaT(T, RH);
    const a = d < 2 ? 1 : d <= 8 ? 0 : d <= 10 ? 1 : 2;
    const b = rain === 0 ? 0 : rain <= 0.1 ? 1 : 2;
    const c = wind < 12 ? 0 : wind <= 25 ? 1 : 2;
    return Math.max(a, b, c);
  }
  const ICON = ["✅", "⚠️", "❌"], COLOR = ["#C8F2D6", "#FFE2B0", "#FFB8C6"];
  const LABEL = i => [t().ok, t().mid, t().bad][i];
  const SKY = c => c === 0 ? "☀️" : c <= 3 ? "⛅" : c < 50 ? "🌫️" : c < 70 ? "🌧️" : c < 85 ? "🌦️" : "⛈️";

  /* ---------- 3. DATA (online, else cached) ---------- */
  async function load() {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lon}`
      + `&current=temperature_2m,weather_code&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m`
      + `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,sunset&timezone=auto&forecast_days=7`;
    try {
      const r = await fetch(u); if (!r.ok) throw 0;
      data = await r.json(); data._place = place.name; data._offline = false;
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    } catch (e) {
      try { data = JSON.parse(localStorage.getItem(KEY)); if (data) data._offline = true; } catch (e2) { data = null; }
    }
    paintCard();
  }
  function hoursAhead(n) { // next n hours starting from the current hour
    const h = data.hourly, now = new Date().toISOString().slice(0, 13), out = [];
    let i = h.time.findIndex(x => x.slice(0, 13) >= now); if (i < 0) i = 0;
    for (let k = i; k < Math.min(i + n, h.time.length); k++)
      out.push({ time: h.time[k], r: rate(h.temperature_2m[k], h.relative_humidity_2m[k], h.precipitation[k], h.wind_speed_10m[k]) });
    return out;
  }
  const hr12 = s => { const h = +s.slice(11, 13); return h === 0 ? "12 am" : h < 12 ? h + " am" : h === 12 ? "12 pm" : (h - 12) + " pm"; };
  const dayName = (s, i) => i === 0 ? t().today : new Date(s).toLocaleDateString(t().loc, { weekday: "short" });

  function summaryText() {
    const d = data, hrs = hoursAhead(12), good = hrs.filter(x => x.r === 0);
    const ri = d.daily.precipitation_sum.findIndex((x, i) => i < 5 && x > 0.1);
    const rain = ri < 0 ? t().dry : t().rainDay(dayName(d.daily.time[ri], ri));
    const best = good.length ? t().best(hr12(good[0].time) + " – " + hr12(good[good.length - 1].time)) : t().nobest;
    return t().sum(Math.round(d.current.temperature_2m), rain, best);
  }

  /* ---------- 4. UI ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .knw-card{display:flex;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 4px 14px rgba(11,42,91,.12);cursor:pointer;margin:12px 0;font-family:inherit;color:#14213D}
  .knw-temp{font-size:26px;font-weight:800;line-height:1}.knw-sub{font-size:12px;color:#5B6B88}
  .knw-pill{margin-left:auto;padding:8px 14px;border-radius:20px;font-weight:700;font-size:14px}
  .knw-page{position:fixed;inset:0;z-index:9999;background:#EAF1FB;overflow:auto;font-family:inherit;color:#14213D;padding:env(safe-area-inset-top,0) 0 24px}
  .knw-top{background:linear-gradient(135deg,#0B2A5B,#2E7D32);color:#fff;padding:22px 20px 40px;border-radius:0 0 28px 28px}
  .knw-top h1{font-size:46px;margin:6px 0}.knw-box{background:#fff;border-radius:20px;padding:16px;margin:14px 16px 0;box-shadow:0 4px 14px rgba(11,42,91,.10)}
  .knw-row{display:flex;gap:10px;overflow-x:auto;padding:6px 0}.knw-h{min-width:62px;text-align:center;font-size:12px}
  .knw-h b{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;margin:0 auto 4px;font-size:18px}
  .knw-btn{border:0;border-radius:14px;padding:10px 16px;font-weight:700;cursor:pointer;background:#E3EDFF;color:#0B2A5B;font-size:15px}
  .knw-d{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #E3EAF5;font-size:15px}`;
  document.head.appendChild(css);

  function paintCard() {
    const el = document.getElementById("weather-card"); if (!el) return;
    if (!data) { el.innerHTML = `<div class="knw-card"><span>🌤️</span><span class="knw-sub">${t().load}</span></div>`; return; }
    const now = hoursAhead(1)[0].r;
    el.innerHTML = `<div class="knw-card" id="knw-open"><div><div class="knw-temp">${Math.round(data.current.temperature_2m)}°C</div>
      <div class="knw-sub">${data._place} ${SKY(data.current.weather_code)}</div></div>
      <div style="margin-left:8px"><div class="knw-sub">${t().spray}</div></div>
      <div class="knw-pill" style="background:${COLOR[now]}">${ICON[now]} ${LABEL(now)}</div></div>`;
    document.getElementById("knw-open").onclick = openPage;
  }

  function openPage() {
    if (!data) { alert(t().none); return; }
    const d = data.daily, hrs = hoursAhead(12);
    const pg = document.createElement("div"); pg.className = "knw-page";
    pg.innerHTML = `<div class="knw-top"><button class="knw-btn" id="knw-x">← ${t().close}</button>
      <div style="margin-top:14px;opacity:.9">${data._place}, ${new Date().toLocaleDateString(t().loc, { day: "numeric", month: "short" })}</div>
      <h1>${Math.round(data.current.temperature_2m)}°C ${SKY(data.current.weather_code)}</h1>
      <div>${Math.round(d.temperature_2m_max[0])}° / ${Math.round(d.temperature_2m_min[0])}° &nbsp; 🌅 ${d.sunset[0].slice(11, 16)}</div>
      ${data._offline ? `<div style="margin-top:8px;font-size:12px">${t().offline}</div>` : ""}</div>
    <div class="knw-box" style="margin-top:-22px"><button class="knw-btn" id="knw-say">🔊 ${t().listen}</button>
      <p style="margin-top:10px;line-height:1.55" id="knw-sum">${summaryText()}</p></div>
    <div class="knw-box"><b>${t().days}</b>${d.time.slice(0, 5).map((s, i) => `<div class="knw-d"><span>${dayName(s, i)}</span>
      <span>${SKY(d.weather_code[i])} ${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°</span>
      <span>💧 ${d.precipitation_sum[i]} mm</span></div>`).join("")}</div>
    <div class="knw-box"><b>${t().hours}</b><div class="knw-row">${hrs.map((h, i) => `<div class="knw-h"><b style="background:${COLOR[h.r]}">${ICON[h.r]}</b>${i === 0 ? t().now : hr12(h.time)}</div>`).join("")}</div>
      <div style="font-size:12px;margin-top:6px">✅ ${t().ok} &nbsp; ⚠️ ${t().mid} &nbsp; ❌ ${t().bad}</div></div>
    <div class="knw-box"><b>${t().how}</b><ul style="padding-left:20px;line-height:1.7;margin-top:6px">${t().rules.map(r => `<li>${r}</li>`).join("")}</ul>
      <p style="font-size:13px;color:#5B6B88">${t().trust}</p></div>`;
    document.body.appendChild(pg);
    pg.querySelector("#knw-x").onclick = () => { speechSynthesis.cancel(); pg.remove(); };
    pg.querySelector("#knw-say").onclick = () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pg.querySelector("#knw-sum").textContent); u.lang = t().loc; speechSynthesis.speak(u); };
  }

  /* ---------- 5. PUBLIC API ---------- */
  window.KNWeather = {
    setLanguage(l) { lang = String(l || "en").toLowerCase().slice(0, 2); if (!W[lang]) lang = "en"; paintCard(); },
    refresh: load
  };
  // Start: try GPS, fall back to Mysuru
  document.addEventListener("DOMContentLoaded", () => {
    paintCard();
    if (navigator.geolocation) navigator.geolocation.getCurrentPosition(
      p => { place = { name: "📍", lat: p.coords.latitude, lon: p.coords.longitude }; load(); },
      () => load(), { timeout: 4000 });
    else load();
  });
  addEventListener("online", load);
})();