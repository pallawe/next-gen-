/* KrishiNetra: Pesticides page (chemical + toxicity -> organic alternative -> buy link).
   Self-contained. Open it with:  KNPesticide.open("kn")
   It also opens by itself when the user taps the "Pests" button. */
(function () {
  /* ---------- WHERE TO BUY: change only this block to use another website ---------- */
  const STORES = [
    ["Amazon.in", q => "https://www.amazon.in/s?k=" + encodeURIComponent(q)],
    ["BigHaat",   q => "https://www.bighaat.com/search?q=" + encodeURIComponent(q)]
  ];

  /* ---------- UI TEXT ---------- */
  const U = {
    en: { loc: "en-IN", title: "Pesticide guide", sub: "Chemical vs organic", search: "Search pest or crop…", chem: "Chemical (commonly used)", org: "Organic alternative",
      buy: "Buy", close: "Close", none: "No pest found", bee: "Very toxic to bees", fish: "Toxic to fish and water life", hint: "Tap a pest to open",
      tox: { Ib: "Highly hazardous", II: "Moderately hazardous", III: "Slightly hazardous", U: "Unlikely hazardous" },
      note: "Toxicity is the WHO hazard class, a general guide. The colour triangle and label on the pack are final. Use only products registered in India for your crop, and follow the label. Organic doses are common practice: confirm with your UAS / KVK officer.",
      leg: "WHO class" },
    hi: { loc: "hi-IN", title: "कीटनाशक गाइड", sub: "रासायनिक बनाम जैविक", search: "कीट या फसल खोजें…", chem: "रासायनिक (आम तौर पर उपयोग)", org: "जैविक विकल्प",
      buy: "खरीदें", close: "बंद करें", none: "कोई कीट नहीं मिला", bee: "मधुमक्खियों के लिए बहुत विषैला", fish: "मछली और जल-जीवों के लिए विषैला", hint: "खोलने के लिए कीट पर टैप करें",
      tox: { Ib: "अत्यधिक खतरनाक", II: "मध्यम खतरनाक", III: "कम खतरनाक", U: "खतरनाक होने की संभावना कम" },
      note: "विषाक्तता WHO की खतरा श्रेणी है, यह सामान्य मार्गदर्शन है। पैक पर रंगीन त्रिकोण और लेबल अंतिम हैं। अपनी फसल के लिए भारत में पंजीकृत उत्पाद ही लें और लेबल का पालन करें। जैविक मात्राएँ आम प्रचलन की हैं: UAS / KVK अधिकारी से पुष्टि करें।",
      leg: "WHO श्रेणी" },
    kn: { loc: "kn-IN", title: "ಕೀಟನಾಶಕ ಮಾರ್ಗದರ್ಶಿ", sub: "ರಾಸಾಯನಿಕ vs ಸಾವಯವ", search: "ಕೀಟ ಅಥವಾ ಬೆಳೆ ಹುಡುಕಿ…", chem: "ರಾಸಾಯನಿಕ (ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವವು)", org: "ಸಾವಯವ ಪರ್ಯಾಯ",
      buy: "ಖರೀದಿಸಿ", close: "ಮುಚ್ಚಿ", none: "ಯಾವ ಕೀಟವೂ ಸಿಗಲಿಲ್ಲ", bee: "ಜೇನುನೊಣಗಳಿಗೆ ತುಂಬಾ ವಿಷಕಾರಿ", fish: "ಮೀನು ಮತ್ತು ಜಲಜೀವಿಗಳಿಗೆ ವಿಷಕಾರಿ", hint: "ತೆರೆಯಲು ಕೀಟದ ಮೇಲೆ ಒತ್ತಿ",
      tox: { Ib: "ಅತಿ ಅಪಾಯಕಾರಿ", II: "ಮಧ್ಯಮ ಅಪಾಯಕಾರಿ", III: "ಸ್ವಲ್ಪ ಅಪಾಯಕಾರಿ", U: "ಅಪಾಯ ಸಾಧ್ಯತೆ ಕಡಿಮೆ" },
      note: "ವಿಷತ್ವವು WHO ಅಪಾಯ ವರ್ಗ, ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ. ಪ್ಯಾಕ್ ಮೇಲಿನ ಬಣ್ಣದ ತ್ರಿಕೋನ ಮತ್ತು ಲೇಬಲ್ ಅಂತಿಮ. ನಿಮ್ಮ ಬೆಳೆಗೆ ಭಾರತದಲ್ಲಿ ನೋಂದಾಯಿತ ಉತ್ಪನ್ನಗಳನ್ನೇ ಬಳಸಿ ಮತ್ತು ಲೇಬಲ್ ಪಾಲಿಸಿ. ಸಾವಯವ ಪ್ರಮಾಣಗಳು ಸಾಮಾನ್ಯ ಪದ್ಧತಿ: UAS / KVK ಅಧಿಕಾರಿಯನ್ನು ಕೇಳಿ.",
      leg: "WHO ವರ್ಗ" }
  };

  /* ---------- ORGANIC PRODUCTS: written once, reused by every pest. q = what to search in the shop ---------- */
  const O = {
    neem:   { q: "neem oil organic pesticide", en: ["Neem oil", "3–5 ml + 1 ml soap per litre water. Spray in the evening every 7 days."], hi: ["नीम तेल", "1 लीटर पानी में 3–5 मिली नीम तेल + 1 मिली साबुन। शाम को हर 7 दिन में छिड़कें।"], kn: ["ಬೇವಿನ ಎಣ್ಣೆ", "1 ಲೀಟರ್ ನೀರಿಗೆ 3–5 ಮಿ.ಲೀ ಬೇವಿನ ಎಣ್ಣೆ + 1 ಮಿ.ಲೀ ಸಾಬೂನು. ಸಂಜೆ, ಪ್ರತಿ 7 ದಿನಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ."] },
    nske:   { q: "neem seed kernel powder", en: ["Neem seed kernel extract", "Soak 50 g crushed seed in 1 litre water overnight, filter, add soap. Spray weekly."], hi: ["नीम बीज अर्क", "50 ग्राम कुटा नीम बीज 1 लीटर पानी में रात भर भिगोएँ, छानें, साबुन मिलाएँ। हफ्ते में एक बार छिड़कें।"], kn: ["ಬೇವಿನ ಬೀಜದ ಕಷಾಯ", "1 ಲೀಟರ್ ನೀರಿಗೆ 50 ಗ್ರಾಂ ಬೇವಿನ ಬೀಜ ಪುಡಿ ರಾತ್ರಿ ನೆನೆಸಿ, ಸೋಸಿ, ಸಾಬೂನು ಹಾಕಿ. ವಾರಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ."] },
    ystick: { q: "yellow sticky trap", en: ["Yellow sticky traps", "10–12 traps per acre at plant height."], hi: ["पीले चिपचिपे जाल", "प्रति एकड़ 10–12 जाल, पौधे की ऊँचाई पर।"], kn: ["ಹಳದಿ ಅಂಟು ಬಲೆ", "ಎಕರೆಗೆ 10–12 ಬಲೆ, ಗಿಡದ ಎತ್ತರದಲ್ಲಿ."] },
    bstick: { q: "blue sticky trap thrips", en: ["Blue sticky traps", "10–12 traps per acre, good for thrips."], hi: ["नीले चिपचिपे जाल", "थ्रिप्स के लिए प्रति एकड़ 10–12 जाल।"], kn: ["ನೀಲಿ ಅಂಟು ಬಲೆ", "ಥ್ರಿಪ್ಸ್‌ಗೆ ಎಕರೆಗೆ 10–12 ಬಲೆ."] },
    lecan:  { q: "Lecanicillium lecanii bio pesticide", en: ["Lecanicillium (fungus)", "5 g per litre water. Spray in the evening."], hi: ["लेकेनिसिलियम (फफूँद)", "5 ग्राम प्रति लीटर पानी। शाम को छिड़कें।"], kn: ["ಲೆಕ್ಯಾನಿಸಿಲಿಯಂ (ಶಿಲೀಂಧ್ರ)", "ಲೀಟರ್ ನೀರಿಗೆ 5 ಗ್ರಾಂ. ಸಂಜೆ ಸಿಂಪಡಿಸಿ."] },
    beau:   { q: "Beauveria bassiana bio pesticide", en: ["Beauveria bassiana (fungus)", "5 g per litre water. Spray in the evening."], hi: ["ब्यूवेरिया बैसियाना (फफूँद)", "5 ग्राम प्रति लीटर पानी। शाम को छिड़कें।"], kn: ["ಬ್ಯೂವೇರಿಯಾ ಬಾಸಿಯಾನಾ (ಶಿಲೀಂಧ್ರ)", "ಲೀಟರ್ ನೀರಿಗೆ 5 ಗ್ರಾಂ. ಸಂಜೆ ಸಿಂಪಡಿಸಿ."] },
    meta:   { q: "Metarhizium anisopliae bio pesticide", en: ["Metarhizium (fungus)", "5 g per litre as spray, or mix with compost into the soil."], hi: ["मेटारिज़ियम (फफूँद)", "5 ग्राम प्रति लीटर छिड़कें या खाद में मिलाकर मिट्टी में डालें।"], kn: ["ಮೆಟಾರೈಜಿಯಂ (ಶಿಲೀಂಧ್ರ)", "ಲೀಟರ್ ನೀರಿಗೆ 5 ಗ್ರಾಂ ಸಿಂಪಡಿಸಿ ಅಥವಾ ಕಾಂಪೋಸ್ಟ್ ಜೊತೆ ಮಣ್ಣಿಗೆ ಹಾಕಿ."] },
    bt:     { q: "Bacillus thuringiensis bt organic", en: ["Bt (Bacillus thuringiensis)", "2 g per litre. Spray on young caterpillars in the evening."], hi: ["बीटी (बैसिलस थुरिंजिएन्सिस)", "2 ग्राम प्रति लीटर। छोटी इल्लियों पर शाम को छिड़कें।"], kn: ["ಬಿಟಿ (ಬ್ಯಾಸಿಲಸ್ ತುರಿಂಜಿಯೆನ್ಸಿಸ್)", "ಲೀಟರ್ ನೀರಿಗೆ 2 ಗ್ರಾಂ. ಸಣ್ಣ ಹುಳುಗಳ ಮೇಲೆ ಸಂಜೆ ಸಿಂಪಡಿಸಿ."] },
    tricho: { q: "Trichogramma egg card", en: ["Trichogramma egg cards", "Release in the field every week as the supplier says."], hi: ["ट्राइकोग्रामा अंडा कार्ड", "सप्लायर के अनुसार हर हफ्ते खेत में छोड़ें।"], kn: ["ಟ್ರೈಕೊಗ್ರಾಮಾ ಮೊಟ್ಟೆ ಕಾರ್ಡ್", "ಪೂರೈಕೆದಾರರ ಸೂಚನೆಯಂತೆ ವಾರಕ್ಕೊಮ್ಮೆ ಹೊಲದಲ್ಲಿ ಬಿಡಿ."] },
    hanpv:  { q: "HaNPV virus Helicoverpa", en: ["HaNPV virus spray", "Spray as per pack on young caterpillars, in the evening."], hi: ["एचएएनपीवी वायरस", "पैक के अनुसार छोटी इल्लियों पर शाम को छिड़कें।"], kn: ["ಎಚ್‌ಎಎನ್‌ಪಿವಿ ವೈರಸ್", "ಪ್ಯಾಕ್ ಸೂಚನೆಯಂತೆ ಸಣ್ಣ ಹುಳುಗಳ ಮೇಲೆ ಸಂಜೆ ಸಿಂಪಡಿಸಿ."] },
    phero:  { q: "pheromone trap lure insect", en: ["Pheromone traps", "5 traps per acre. Change the lure every 3–4 weeks."], hi: ["फेरोमोन जाल", "प्रति एकड़ 5 जाल। ल्योर हर 3–4 हफ्ते बदलें।"], kn: ["ಫೆರೋಮೋನ್ ಬಲೆ", "ಎಕರೆಗೆ 5 ಬಲೆ. ಲೂರ್ 3–4 ವಾರಕ್ಕೊಮ್ಮೆ ಬದಲಿಸಿ."] },
    meug:   { q: "fruit fly trap methyl eugenol", en: ["Fruit fly traps (methyl eugenol)", "4–5 traps per acre. Change the lure every month."], hi: ["फल मक्खी जाल (मिथाइल यूजेनॉल)", "प्रति एकड़ 4–5 जाल। ल्योर हर महीने बदलें।"], kn: ["ಹಣ್ಣಿನ ನೊಣ ಬಲೆ (ಮೀಥೈಲ್ ಯೂಜಿನಾಲ್)", "ಎಕರೆಗೆ 4–5 ಬಲೆ. ಲೂರ್ ತಿಂಗಳಿಗೊಮ್ಮೆ ಬದಲಿಸಿ."] },
    sulphur:{ q: "wettable sulphur organic", en: ["Wettable sulphur", "2–3 g per litre. Do not spray in hot noon sun."], hi: ["गीला सल्फर", "2–3 ग्राम प्रति लीटर। तेज़ दोपहर की धूप में न छिड़कें।"], kn: ["ತೇವಗೊಳ್ಳುವ ಗಂಧಕ", "ಲೀಟರ್ ನೀರಿಗೆ 2–3 ಗ್ರಾಂ. ಬಿಸಿ ಮಧ್ಯಾಹ್ನ ಸಿಂಪಡಿಸಬೇಡಿ."] },
    soap:   { en: ["Soap water spray", "5 g mild soap per litre. Spray both sides of leaves."], hi: ["साबुन का घोल", "1 लीटर पानी में 5 ग्राम हल्का साबुन। पत्तों के दोनों ओर छिड़कें।"], kn: ["ಸಾಬೂನು ನೀರು", "ಲೀಟರ್ ನೀರಿಗೆ 5 ಗ್ರಾಂ ಮೃದು ಸಾಬೂನು. ಎಲೆಯ ಎರಡೂ ಬದಿ ಸಿಂಪಡಿಸಿ."] },
    garlic: { en: ["Garlic-chilli extract", "Grind 50 g garlic and 50 g green chilli in 1 litre water, keep overnight, filter, add soap, mix into 10 litres water."], hi: ["लहसुन-मिर्च अर्क", "50 ग्राम लहसुन और 50 ग्राम हरी मिर्च 1 लीटर पानी में पीसें, रात भर रखें, छानें, साबुन मिलाकर 10 लीटर पानी में घोलें।"], kn: ["ಬೆಳ್ಳುಳ್ಳಿ-ಮೆಣಸಿನಕಾಯಿ ಕಷಾಯ", "50 ಗ್ರಾಂ ಬೆಳ್ಳುಳ್ಳಿ, 50 ಗ್ರಾಂ ಹಸಿ ಮೆಣಸು 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಅರೆದು ರಾತ್ರಿ ಇಟ್ಟು, ಸೋಸಿ, ಸಾಬೂನು ಹಾಕಿ 10 ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ."] },
    hand:   { en: ["Hand picking", "Collect caterpillars at night or early morning and destroy them."], hi: ["हाथ से चुनना", "रात या सुबह इल्लियाँ चुनकर नष्ट करें।"], kn: ["ಕೈಯಿಂದ ಆರಿಸುವುದು", "ರಾತ್ರಿ ಅಥವಾ ಬೆಳಿಗ್ಗೆ ಹುಳುಗಳನ್ನು ಆರಿಸಿ ನಾಶಮಾಡಿ."] },
    trap:   { en: ["Trap crop", "Grow marigold (fruit borer) or mustard (cabbage moth) around the field."], hi: ["ट्रैप फसल", "खेत के चारों ओर गेंदा (फल छेदक) या सरसों (गोभी कीट) लगाएँ।"], kn: ["ಬಲೆ ಬೆಳೆ", "ಹೊಲದ ಸುತ್ತ ಚೆಂಡುಹೂ (ಕಾಯಿ ಕೊರೆಯುವ ಹುಳು) ಅಥವಾ ಸಾಸಿವೆ (ಎಲೆಕೋಸು ಹುಳು) ಬೆಳೆಸಿ."] },
    clean:  { en: ["Clean field", "Remove crop residue and weeds. Plough deep after harvest."], hi: ["खेत की सफाई", "फसल अवशेष और खरपतवार हटाएँ। कटाई के बाद गहरी जुताई करें।"], kn: ["ಹೊಲ ಸ್ವಚ್ಛತೆ", "ಬೆಳೆ ಉಳಿಕೆ ಮತ್ತು ಕಳೆ ತೆಗೆಯಿರಿ. ಕೊಯ್ಲಿನ ನಂತರ ಆಳವಾಗಿ ಉಳುಮೆ ಮಾಡಿ."] },
    water:  { en: ["Water jet", "Wash pests off with a strong water spray in the morning."], hi: ["पानी की तेज़ धार", "सुबह तेज़ पानी की धार से कीट धो दें।"], kn: ["ನೀರಿನ ಜೆಟ್", "ಬೆಳಿಗ್ಗೆ ಬಲವಾದ ನೀರಿನ ಧಾರೆಯಿಂದ ಕೀಟಗಳನ್ನು ತೊಳೆಯಿರಿ."] }
  };

  /* ---------- PESTS: names x3, crops, chemicals [name, WHO class, risk], organic keys ---------- */
  const P = [
    { i: "🦟", n: ["Whitefly", "सफेद मक्खी", "ಬಿಳಿ ನೊಣ"], c: "Tomato, chilli, cotton", ch: [["Imidacloprid", "II", "bee"], ["Acetamiprid", "II", "bee"], ["Thiamethoxam", "III", "bee"]], o: ["ystick", "neem", "lecan", "soap"] },
    { i: "🐜", n: ["Aphids", "माहू (एफिड)", "ಹೇನು (ಏಫಿಡ್)"], c: "Vegetables, cotton, pulses", ch: [["Imidacloprid", "II", "bee"], ["Dimethoate", "II", ""]], o: ["neem", "garlic", "soap", "lecan"] },
    { i: "🪲", n: ["Thrips", "थ्रिप्स", "ಥ್ರಿಪ್ಸ್"], c: "Chilli, onion, tomato", ch: [["Fipronil", "II", "bee"], ["Acephate", "III", ""]], o: ["bstick", "neem", "beau"] },
    { i: "🐛", n: ["Fruit borer", "फल छेदक", "ಕಾಯಿ ಕೊರೆಯುವ ಹುಳು"], c: "Tomato, chickpea, cotton", ch: [["Emamectin benzoate", "II", "fish"], ["Indoxacarb", "II", ""], ["Cypermethrin", "II", "fish"]], o: ["phero", "hanpv", "bt", "tricho", "trap", "hand"] },
    { i: "🍃", n: ["Leaf miner (Tuta)", "पत्ती सुरंगक (टूटा)", "ಎಲೆ ಸುರಂಗ ಹುಳು (ಟ್ಯೂಟಾ)"], c: "Tomato", ch: [["Abamectin", "Ib", "fish"], ["Chlorantraniliprole", "U", ""]], o: ["phero", "neem", "bt", "beau"] },
    { i: "🕷️", n: ["Spider mite", "मकड़ी माइट", "ಜೇಡ ಹುಳ (ಮಿಟೆ)"], c: "Tomato, brinjal, beans", ch: [["Abamectin", "Ib", "fish"], ["Fenpyroximate", "II", "fish"]], o: ["neem", "sulphur", "water", "soap"] },
    { i: "🌱", n: ["Cutworm", "कटुआ कीट", "ಕತ್ತರಿಸುವ ಹುಳು"], c: "Tomato, potato, vegetables", ch: [["Chlorpyrifos", "II", "fish"], ["Lambda-cyhalothrin", "II", "fish"]], o: ["hand", "meta", "clean"] },
    { i: "🌾", n: ["Brown planthopper (rice)", "भूरा फुदका (धान)", "ಕಂದು ಜಿಗಿಹುಳು (ಭತ್ತ)"], c: "Rice", ch: [["Buprofezin", "U", ""], ["Imidacloprid", "II", "bee"]], o: ["meta", "neem", "clean"] },
    { i: "🌾", n: ["Stem borer (rice)", "तना छेदक (धान)", "ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು (ಭತ್ತ)"], c: "Rice", ch: [["Cartap hydrochloride", "II", "fish"], ["Chlorantraniliprole", "U", ""]], o: ["tricho", "phero", "clean"] },
    { i: "🌽", n: ["Fall armyworm (maize)", "फॉल आर्मीवर्म (मक्का)", "ಸೈನಿಕ ಹುಳು (ಮೆಕ್ಕೆಜೋಳ)"], c: "Maize, ragi", ch: [["Emamectin benzoate", "II", "fish"], ["Chlorantraniliprole", "U", ""]], o: ["neem", "meta", "bt", "phero", "hand"] },
    { i: "☁️", n: ["Pink bollworm (cotton)", "गुलाबी सुंडी (कपास)", "ಗುಲಾಬಿ ಕಾಯಿ ಹುಳು (ಹತ್ತಿ)"], c: "Cotton", ch: [["Profenofos", "II", "fish"], ["Quinalphos", "II", ""], ["Cypermethrin", "II", "fish"]], o: ["phero", "bt", "tricho", "clean"] },
    { i: "🐞", n: ["Mealybug", "मिलीबग", "ಹಿಟ್ಟು ತಿಗಣೆ"], c: "Papaya, cotton, mulberry", ch: [["Profenofos", "II", "fish"], ["Buprofezin", "U", ""]], o: ["lecan", "neem", "soap", "water"] },
    { i: "🦋", n: ["Diamondback moth (cabbage)", "डायमंडबैक मॉथ (पत्तागोभी)", "ಡೈಮಂಡ್‌ಬ್ಯಾಕ್ ಚಿಟ್ಟೆ (ಎಲೆಕೋಸು)"], c: "Cabbage, cauliflower", ch: [["Indoxacarb", "II", ""], ["Emamectin benzoate", "II", "fish"]], o: ["trap", "bt", "nske", "phero"] },
    { i: "🪰", n: ["Fruit fly", "फल मक्खी", "ಹಣ್ಣಿನ ನೊಣ"], c: "Mango, guava, gourds", ch: [["Malathion", "III", ""], ["Dimethoate", "II", ""]], o: ["meug", "clean", "neem"] }
  ];

  const TOXCOL = { Ib: "#C62828", II: "#EF6C00", III: "#F9A825", U: "#2E7D32" };
  const IDX = { en: 0, hi: 1, kn: 2 };
  const getL = () => { try { return U[L] ? L : "en"; } catch (e) { return "en"; } };

  /* ---------- STYLE ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .knp{position:fixed;inset:0;z-index:10001;background:#F3F7F2;overflow:auto;font-family:system-ui,"Noto Sans Kannada","Noto Sans Devanagari",sans-serif;color:#14213D;padding-bottom:30px}
  .knp-top{background:linear-gradient(135deg,#B71C1C,#2E7D32);color:#fff;padding:calc(18px + env(safe-area-inset-top,0px)) 18px 22px;border-radius:0 0 26px 26px}
  .knp-top h1{font-size:26px;margin:10px 0 2px}.knp-top p{opacity:.92;font-size:14px}
  .knp-x{border:0;border-radius:14px;padding:9px 16px;font-weight:700;font-size:15px;cursor:pointer;background:#fff;color:#14213D}
  .knp-s{width:calc(100% - 32px);margin:14px 16px 4px;padding:13px 16px;border-radius:14px;border:2px solid #C9D6C7;font-size:16px;background:#fff;color:#14213D}
  .knp-h{margin:4px 18px 8px;font-size:12px;color:#5B6B88}
  .knp details{background:#fff;border-radius:18px;margin:0 16px 12px;box-shadow:0 4px 14px rgba(20,33,61,.10);overflow:hidden}
  .knp summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;gap:12px;align-items:center}
  .knp summary::-webkit-details-marker{display:none}.knp summary::after{content:"▾";margin-left:auto;color:#5B6B88}
  .knp details[open] summary::after{content:"▴"}
  .knp-i{font-size:30px}.knp summary b{display:block;font-size:17px}.knp summary small{color:#5B6B88;font-size:12px}
  .knp-b{padding:0 16px 14px}
  .knp-b h3{font-size:13px;letter-spacing:.4px;text-transform:uppercase;margin:12px 0 6px}
  .knp-r{border-radius:14px;padding:10px 12px;margin-bottom:8px;font-size:14px;line-height:1.5}
  .knp-c{background:#FDECEA;border-left:5px solid #C62828}.knp-g{background:#E8F5E9;border-left:5px solid #2E7D32}
  .knp-t{display:inline-block;color:#fff;border-radius:10px;padding:2px 9px;font-size:12px;font-weight:700;margin-left:6px}
  .knp-w{display:block;font-size:12px;color:#8A3B12;margin-top:2px}
  .knp-buy{display:inline-block;margin:6px 6px 0 0;padding:7px 13px;border-radius:12px;background:#2E7D32;color:#fff;font-weight:700;font-size:13px;text-decoration:none}
  .knp-buy.alt{background:#fff;color:#2E7D32;border:2px solid #2E7D32}
  .knp-n{margin:6px 16px 0;background:#FFF3E0;border-left:6px solid #F57C00;border-radius:12px;padding:12px 14px;font-size:13px;line-height:1.6;color:#4E342E}`;
  document.head.appendChild(css);

  /* ---------- PAGE ---------- */
  function card(p, l, k) {
    const u = U[l];
    const chem = p.ch.map(c => `<div class="knp-r knp-c"><b>${c[0]}</b><span class="knp-t" style="background:${TOXCOL[c[1]]}">${u.leg} ${c[1]}: ${u.tox[c[1]]}</span>${c[2] ? `<span class="knp-w">⚠ ${u[c[2]]}</span>` : ""}</div>`).join("");
    const org = p.o.map(key => { const o = O[key], tx = o[l] || o.en;
      const buy = o.q ? STORES.map((s, j) => `<a class="knp-buy${j ? " alt" : ""}" href="${s[1](o.q)}" target="_blank" rel="noopener">🛒 ${u.buy}: ${s[0]}</a>`).join("") : "";
      return `<div class="knp-r knp-g"><b>${tx[0]}</b><br>${tx[1]}<br>${buy}</div>`; }).join("");
    return `<details data-s="${(p.n.join(" ") + " " + p.c).toLowerCase()}"><summary><span class="knp-i">${p.i}</span><div><b>${p.n[k]}</b><small>${p.c}</small></div></summary>
      <div class="knp-b"><h3>🧪 ${u.chem}</h3>${chem}<h3>🌿 ${u.org}</h3>${org}</div></details>`;
  }

  function open(lang) {
    const l = U[lang] ? lang : getL(), u = U[l], k = IDX[l];
    if (document.querySelector(".knp")) return;
    const pg = document.createElement("div"); pg.className = "knp";
    pg.innerHTML = `<div class="knp-top"><button class="knp-x" id="knp-x">← ${u.close}</button><h1>🧪 ${u.title}</h1><p>${u.sub}</p></div>
      <input class="knp-s" id="knp-q" placeholder="${u.search}"><div class="knp-h">${u.hint}</div>
      <div id="knp-l">${P.map(p => card(p, l, k)).join("")}</div><div class="knp-n">${u.note}</div>`;
    document.body.appendChild(pg);
    pg.querySelector("#knp-x").onclick = () => pg.remove();
    pg.querySelector("#knp-q").oninput = e => {
      const v = e.target.value.trim().toLowerCase();
      pg.querySelectorAll("details").forEach(d => d.style.display = !v || d.dataset.s.includes(v) ? "" : "none");
    };
  }

  /* ---------- AUTO-OPEN when the user taps the "Pests" button (not Diseases) ---------- */
  const WORDS = ["pests", "pest", "कीट", "कीटों", "ಕೀಟ", "ಕೀಟಗಳು"];
  const clean = s => s.replace(/[^\p{L}\p{M}\s]/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();
  document.addEventListener("click", e => {
    if (e.target.closest(".knp, nav, #nav")) return;            // ignore clicks inside this page and the bottom bar
    let el = e.target;
    for (let n = 0; el && n < 4 && el.id !== "main"; n++, el = el.parentElement)
      if (WORDS.includes(clean(el.textContent || ""))) { setTimeout(() => open(getL()), 0); return; }
  });

  window.KNPesticide = { open };
})();