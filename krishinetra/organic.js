/* KrishiNetra: Organic cure page. Self-contained, no other file needed.
   Use:  KNOrganic.open("blight", "kn")   |   KNOrganic.label("hi") */
(function () {
  const D = {
    en: { loc: "en-IN", label: "Organic cure", title: "Organic cure", treat: "How to treat", prevent: "Stop it coming back", safety: "Safety",
      listen: "Listen", close: "Close", step: "Step",
      safe: ["Spray in the evening, when Spraying time on Home shows a green tick.", "Test on 2–3 leaves first. Wait one day.", "Wear gloves and a mask. Keep children away.", "Not better in 7–10 days or spreading fast? Show your agri officer."],
      note: "Doses are common organic practice. Confirm with your UAS / KVK officer before use.",
      blight: { name: "Early blight", rem: [
        ["Neem oil spray", "Mix 3–5 ml neem oil and 1 ml liquid soap in 1 litre water. Spray both sides of leaves in the evening, once every 7 days."],
        ["Pseudomonas and Trichoderma", "Mix 10 g Pseudomonas fluorescens in 1 litre water and spray every 10–14 days. Mix 1 kg Trichoderma with 100 kg compost and spread on soil per acre."],
        ["Sour buttermilk spray", "Mix 1 part 3-day-old sour buttermilk with 10 parts water. Spray once a week."]],
        prev: ["Remove and burn the lowest spotted leaves.", "Water at the root or by drip, never from above.", "Do not grow tomato, potato or brinjal in the same plot for 2–3 years.", "Use mulch so soil does not splash on leaves."] },
      curl: { name: "Leaf curl (virus)", rem: [
        ["Remove sick plants", "Pull out the plant with roots at once. Burn or bury it. Wash hands after touching it."],
        ["Yellow sticky traps", "Hang 10–12 traps per acre at plant height. Replace when full of insects."],
        ["Neem seed kernel extract", "Soak 50 g crushed neem seed in 1 litre water overnight, filter, add 1 ml soap. Spray under the leaves once a week to kill whiteflies."],
        ["Barrier crop", "Grow 2–3 rows of maize or sorghum around the field before planting tomato. It blocks whiteflies."]],
        prev: ["The virus cannot be cured. Stop the whitefly that spreads it.", "Grow seedlings under a fine insect net.", "Remove weeds. Do not plant near okra or cotton."] },
      healthy: { name: "Healthy leaf", rem: [
        ["Jeevamrut", "Mix 10 kg cow dung, 10 L cow urine, 2 kg jaggery, 2 kg pulse flour and a handful of soil in 200 L water. Keep 48 hours. Give 200 L per acre with irrigation every 15 days."],
        ["Panchagavya", "Mix 30 ml in 1 litre water. Spray on leaves every 15 days."],
        ["Mulch and compost", "Cover soil near plants with straw. Add compost or neem cake."]],
        prev: ["Do NOT spray any pesticide on a healthy crop.", "Check leaves again in 3 days."] } },
    hi: { loc: "hi-IN", label: "जैविक इलाज", title: "जैविक इलाज", treat: "इलाज कैसे करें", prevent: "दोबारा आने से रोकें", safety: "सावधानी",
      listen: "सुनें", close: "बंद करें", step: "कदम",
      safe: ["शाम को छिड़काव करें, जब होम पर छिड़काव की स्थिति में हरा निशान हो।", "पहले 2–3 पत्तों पर आज़माएँ। एक दिन रुकें।", "दस्ताने और मास्क पहनें। बच्चों को दूर रखें।", "7–10 दिन में सुधार न हो या तेज़ी से फैले तो कृषि अधिकारी को दिखाएँ।"],
      note: "मात्रा आम जैविक खेती के अनुसार है। उपयोग से पहले UAS / KVK अधिकारी से पुष्टि करें।",
      blight: { name: "अगेती झुलसा", rem: [
        ["नीम तेल का छिड़काव", "1 लीटर पानी में 3–5 मिली नीम तेल और 1 मिली तरल साबुन मिलाएँ। शाम को पत्तों के दोनों ओर, हर 7 दिन में छिड़कें।"],
        ["स्यूडोमोनास और ट्राइकोडर्मा", "1 लीटर पानी में 10 ग्राम स्यूडोमोनास फ्लोरेसेन्स मिलाकर हर 10–14 दिन में छिड़कें। प्रति एकड़ 1 किलो ट्राइकोडर्मा को 100 किलो खाद में मिलाकर मिट्टी में डालें।"],
        ["खट्टी छाछ का छिड़काव", "3 दिन पुरानी खट्टी छाछ का 1 भाग और पानी के 10 भाग मिलाएँ। हफ्ते में एक बार छिड़कें।"]],
        prev: ["नीचे के धब्बे वाले पत्ते हटाकर जला दें।", "पानी जड़ में या ड्रिप से दें, ऊपर से नहीं।", "2–3 साल तक उसी खेत में टमाटर, आलू या बैंगन न लगाएँ।", "मल्च बिछाएँ ताकि मिट्टी के छींटे पत्तों पर न पड़ें।"] },
      curl: { name: "पत्ता मुड़ना (वायरस)", rem: [
        ["बीमार पौधे हटाएँ", "पौधे को जड़ समेत तुरंत उखाड़ें। जला दें या गाड़ दें। छूने के बाद हाथ धोएँ।"],
        ["पीले चिपचिपे जाल", "प्रति एकड़ 10–12 जाल पौधे की ऊँचाई पर लगाएँ। कीड़ों से भर जाएँ तो बदलें।"],
        ["नीम बीज अर्क", "50 ग्राम कुटा नीम बीज 1 लीटर पानी में रात भर भिगोएँ, छानें, 1 मिली साबुन मिलाएँ। सफेद मक्खी मारने के लिए पत्तों के नीचे हफ्ते में एक बार छिड़कें।"],
        ["अवरोधक फसल", "टमाटर लगाने से पहले खेत के चारों ओर मक्का या ज्वार की 2–3 कतारें लगाएँ। यह सफेद मक्खी को रोकती हैं।"]],
        prev: ["वायरस का इलाज नहीं है। इसे फैलाने वाली सफेद मक्खी को रोकें।", "पौध महीन कीट-जाल के नीचे तैयार करें।", "खरपतवार हटाएँ। भिंडी या कपास के पास न लगाएँ।"] },
      healthy: { name: "स्वस्थ पत्ता", rem: [
        ["जीवामृत", "200 लीटर पानी में 10 किलो गोबर, 10 लीटर गोमूत्र, 2 किलो गुड़, 2 किलो दाल का आटा और एक मुट्ठी मिट्टी मिलाएँ। 48 घंटे रखें। हर 15 दिन में सिंचाई के साथ प्रति एकड़ 200 लीटर दें।"],
        ["पंचगव्य", "1 लीटर पानी में 30 मिली मिलाएँ। हर 15 दिन में पत्तों पर छिड़कें।"],
        ["मल्च और खाद", "पौधों के पास मिट्टी को पुआल से ढकें। कम्पोस्ट या नीम खली डालें।"]],
        prev: ["स्वस्थ फसल पर कोई कीटनाशक न छिड़कें।", "3 दिन बाद पत्ते फिर जाँचें।"] } },
    kn: { loc: "kn-IN", label: "ಸಾವಯವ ಪರಿಹಾರ", title: "ಸಾವಯವ ಪರಿಹಾರ", treat: "ಚಿಕಿತ್ಸೆ ಹೇಗೆ", prevent: "ಮತ್ತೆ ಬರದಂತೆ ತಡೆಯಿರಿ", safety: "ಎಚ್ಚರಿಕೆ",
      listen: "ಆಲಿಸಿ", close: "ಮುಚ್ಚಿ", step: "ಹಂತ",
      safe: ["ಸಂಜೆ ಸಿಂಪಡಿಸಿ. ಮುಖಪುಟದ ಸಿಂಪಡಿಸುವ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಹಸಿರು ಗುರುತು ಇರಲಿ.", "ಮೊದಲು 2–3 ಎಲೆಗಳ ಮೇಲೆ ಪ್ರಯತ್ನಿಸಿ. ಒಂದು ದಿನ ಕಾಯಿರಿ.", "ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಮಕ್ಕಳನ್ನು ದೂರವಿಡಿ.", "7–10 ದಿನದಲ್ಲಿ ಸುಧಾರಣೆ ಇಲ್ಲದಿದ್ದರೆ ಅಥವಾ ವೇಗವಾಗಿ ಹರಡಿದರೆ ಕೃಷಿ ಅಧಿಕಾರಿಗೆ ತೋರಿಸಿ."],
      note: "ಪ್ರಮಾಣಗಳು ಸಾಮಾನ್ಯ ಸಾವಯವ ಕೃಷಿ ಪದ್ಧತಿಯಂತೆ. ಬಳಸುವ ಮೊದಲು UAS / KVK ಅಧಿಕಾರಿಯನ್ನು ಕೇಳಿ.",
      blight: { name: "ಆರಂಭಿಕ ಅಂಗಮಾರಿ", rem: [
        ["ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಣೆ", "1 ಲೀಟರ್ ನೀರಿಗೆ 3–5 ಮಿ.ಲೀ ಬೇವಿನ ಎಣ್ಣೆ ಮತ್ತು 1 ಮಿ.ಲೀ ದ್ರವ ಸಾಬೂನು ಬೆರೆಸಿ. ಸಂಜೆ ಎಲೆಯ ಎರಡೂ ಬದಿ, ಪ್ರತಿ 7 ದಿನಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ."],
        ["ಸ್ಯೂಡೊಮೊನಾಸ್ ಮತ್ತು ಟ್ರೈಕೊಡರ್ಮಾ", "1 ಲೀಟರ್ ನೀರಿಗೆ 10 ಗ್ರಾಂ ಸ್ಯೂಡೊಮೊನಾಸ್ ಫ್ಲೋರೆಸೆನ್ಸ್ ಬೆರೆಸಿ 10–14 ದಿನಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ. ಎಕರೆಗೆ 1 ಕೆ.ಜಿ ಟ್ರೈಕೊಡರ್ಮಾವನ್ನು 100 ಕೆ.ಜಿ ಕಾಂಪೋಸ್ಟ್‌ನೊಂದಿಗೆ ಬೆರೆಸಿ ಮಣ್ಣಿಗೆ ಹಾಕಿ."],
        ["ಹುಳಿ ಮಜ್ಜಿಗೆ ಸಿಂಪಡಣೆ", "3 ದಿನದ ಹುಳಿ ಮಜ್ಜಿಗೆ 1 ಭಾಗಕ್ಕೆ 10 ಭಾಗ ನೀರು ಬೆರೆಸಿ. ವಾರಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ."]],
        prev: ["ಕೆಳಗಿನ ಚುಕ್ಕೆ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಸುಡಿ.", "ಬುಡಕ್ಕೆ ಅಥವಾ ಹನಿ ನೀರಾವರಿಯಲ್ಲಿ ನೀರು ಕೊಡಿ, ಮೇಲಿನಿಂದ ಬೇಡ.", "2–3 ವರ್ಷ ಅದೇ ಹೊಲದಲ್ಲಿ ಟೊಮೆಟೊ, ಆಲೂಗಡ್ಡೆ, ಬದನೆ ಬೇಡ.", "ಮಣ್ಣಿನ ಸಿಡಿತ ಎಲೆಗೆ ಬೀಳದಂತೆ ಹೊದಿಕೆ ಹಾಕಿ."] },
      curl: { name: "ಎಲೆ ಸುರುಳಿ ರೋಗ (ವೈರಸ್)", rem: [
        ["ರೋಗಪೀಡಿತ ಗಿಡ ತೆಗೆಯಿರಿ", "ತಕ್ಷಣ ಬೇರು ಸಮೇತ ಕಿತ್ತು ಸುಡಿ ಅಥವಾ ಹೂತುಹಾಕಿ. ಮುಟ್ಟಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ."],
        ["ಹಳದಿ ಅಂಟು ಬಲೆ", "ಎಕರೆಗೆ 10–12 ಬಲೆಗಳನ್ನು ಗಿಡದ ಎತ್ತರದಲ್ಲಿ ಕಟ್ಟಿ. ಕೀಟ ತುಂಬಿದಾಗ ಬದಲಿಸಿ."],
        ["ಬೇವಿನ ಬೀಜದ ಕಷಾಯ", "50 ಗ್ರಾಂ ಬೇವಿನ ಬೀಜ ಪುಡಿಯನ್ನು 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ರಾತ್ರಿ ನೆನೆಸಿ, ಸೋಸಿ, 1 ಮಿ.ಲೀ ಸಾಬೂನು ಹಾಕಿ. ಬಿಳಿ ನೊಣ ಕೊಲ್ಲಲು ಎಲೆಯ ಕೆಳಭಾಗಕ್ಕೆ ವಾರಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ."],
        ["ತಡೆ ಬೆಳೆ", "ಟೊಮೆಟೊ ನಾಟಿಗೆ ಮೊದಲು ಹೊಲದ ಸುತ್ತ ಮುಸುಕಿನ ಜೋಳ ಅಥವಾ ಜೋಳದ 2–3 ಸಾಲು ಬೆಳೆಸಿ. ಇದು ಬಿಳಿ ನೊಣ ತಡೆಯುತ್ತದೆ."]],
        prev: ["ವೈರಸ್ ಗುಣಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಹರಡುವ ಬಿಳಿ ನೊಣ ತಡೆಯಿರಿ.", "ಸಸಿಗಳನ್ನು ತೆಳು ಕೀಟ ಬಲೆಯ ಕೆಳಗೆ ಬೆಳೆಸಿ.", "ಕಳೆ ತೆಗೆಯಿರಿ. ಬೆಂಡೆ ಅಥವಾ ಹತ್ತಿ ಹತ್ತಿರ ನಾಟಿ ಮಾಡಬೇಡಿ."] },
      healthy: { name: "ಆರೋಗ್ಯಕರ ಎಲೆ", rem: [
        ["ಜೀವಾಮೃತ", "200 ಲೀ ನೀರಿಗೆ 10 ಕೆ.ಜಿ ಸೆಗಣಿ, 10 ಲೀ ಗೋಮೂತ್ರ, 2 ಕೆ.ಜಿ ಬೆಲ್ಲ, 2 ಕೆ.ಜಿ ಬೇಳೆ ಹಿಟ್ಟು, ಒಂದು ಹಿಡಿ ಮಣ್ಣು ಬೆರೆಸಿ 48 ಗಂಟೆ ಇಡಿ. ಎಕರೆಗೆ 200 ಲೀ, ನೀರಿನೊಂದಿಗೆ 15 ದಿನಕ್ಕೊಮ್ಮೆ ಕೊಡಿ."],
        ["ಪಂಚಗವ್ಯ", "1 ಲೀಟರ್ ನೀರಿಗೆ 30 ಮಿ.ಲೀ ಬೆರೆಸಿ. 15 ದಿನಕ್ಕೊಮ್ಮೆ ಎಲೆಗೆ ಸಿಂಪಡಿಸಿ."],
        ["ಹೊದಿಕೆ ಮತ್ತು ಕಾಂಪೋಸ್ಟ್", "ಗಿಡದ ಬುಡಕ್ಕೆ ಹುಲ್ಲಿನ ಹೊದಿಕೆ ಹಾಕಿ. ಕಾಂಪೋಸ್ಟ್ ಅಥವಾ ಬೇವಿನ ಹಿಂಡಿ ಹಾಕಿ."]],
        prev: ["ಆರೋಗ್ಯಕರ ಬೆಳೆಗೆ ಯಾವುದೇ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಬೇಡಿ.", "3 ದಿನದ ನಂತರ ಮತ್ತೆ ಎಲೆ ನೋಡಿ."] } }
  };
  const get = l => D[l] || D.en;

  const css = document.createElement("style");
  css.textContent = `
  .kno{position:fixed;inset:0;z-index:10000;background:#F1F8F2;overflow:auto;font-family:system-ui,"Noto Sans Kannada","Noto Sans Devanagari",sans-serif;color:#14213D;padding-bottom:30px}
  .kno-top{background:linear-gradient(135deg,#1B5E20,#43A047);color:#fff;padding:20px 18px 34px;border-radius:0 0 28px 28px;padding-top:calc(20px + env(safe-area-inset-top,0px))}
  .kno-top h1{font-size:28px;margin:12px 0 2px}.kno-top p{opacity:.9;font-size:14px}
  .kno-b{border:0;border-radius:14px;padding:10px 16px;font-weight:700;font-size:15px;cursor:pointer;background:#fff;color:#1B5E20;margin-right:8px}
  .kno h2{font-size:18px;margin:20px 16px 8px}
  .kno-c{background:#fff;border-radius:18px;padding:14px 16px;margin:0 16px 12px;box-shadow:0 4px 14px rgba(27,94,32,.12);display:flex;gap:12px}
  .kno-n{flex:none;width:34px;height:34px;border-radius:50%;background:#2E7D32;color:#fff;display:grid;place-items:center;font-weight:800}
  .kno-c b{display:block;font-size:16px;margin-bottom:4px}.kno-c span{font-size:14px;line-height:1.55;color:#37465F}
  .kno-p{margin:0 16px;padding-left:22px;line-height:1.8;font-size:15px}
  .kno-w{margin:14px 16px 0;background:#FFF3E0;border-left:6px solid #F57C00;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.6;color:#4E342E}`;
  document.head.appendChild(css);

  function open(cls, lang) {
    const t = get(lang), d = t[cls]; if (!d) return;
    const pg = document.createElement("div"); pg.className = "kno";
    pg.innerHTML = `<div class="kno-top"><button class="kno-b" id="kno-x">← ${t.close}</button><button class="kno-b" id="kno-say">🔊 ${t.listen}</button>
      <h1>🌿 ${t.title}</h1><p>${d.name}</p></div>
      <h2>${t.treat}</h2>${d.rem.map((r, i) => `<div class="kno-c"><div class="kno-n">${i + 1}</div><div><b>${r[0]}</b><span>${r[1]}</span></div></div>`).join("")}
      <h2>${t.prevent}</h2><ul class="kno-p">${d.prev.map(x => `<li>${x}</li>`).join("")}</ul>
      <h2>${t.safety}</h2><ul class="kno-p">${t.safe.map(x => `<li>${x}</li>`).join("")}</ul>
      <div class="kno-w">${t.note}</div>`;
    document.body.appendChild(pg);
    pg.querySelector("#kno-x").onclick = () => { speechSynthesis.cancel(); pg.remove(); };
    pg.querySelector("#kno-say").onclick = () => {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(d.name + ". " + d.rem.map(r => r[0] + ". " + r[1]).join(" "));
      u.lang = t.loc; speechSynthesis.speak(u);
    };
  }
  window.KNOrganic = { open, label: l => get(l).label };
})();