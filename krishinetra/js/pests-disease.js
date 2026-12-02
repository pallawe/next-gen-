
/* KrishiNetra - Pests & Diseases Catalogue */
(function () {
  const issue = (type, stage, name, symptoms, management) => ({ type, stage, name, symptoms, management });
  const catalogue = [
    { name:"Rice", icon:"🌾", issues:[
      issue("Disease","Seedling","Rice Blast","Spindle-shaped lesions with grey centres and brown margins on leaves.",["Use locally recommended resistant varieties.","Avoid excessive nitrogen application.","Remove heavily affected residues where practical.","Ask the local agriculture officer about approved treatment options."]),
      issue("Disease","Vegetative","Bacterial Leaf Blight","Water-soaked yellowish streaks from leaf tips or edges that may turn straw-coloured.",["Use clean seed and resistant varieties where available.","Maintain field sanitation.","Apply balanced nutrients.","Get confirmation before using pesticides."]),
      issue("Disease","Flowering","Sheath Blight","Oval green-grey lesions near the water line on leaf sheaths.",["Avoid dense planting.","Avoid excessive nitrogen.","Monitor lower sheaths regularly.","Maintain suitable spacing."]),
      issue("Pest","Vegetative","Brown Planthopper","Small insects near the base of tillers. Plants may yellow, dry and show hopperburn patches.",["Check the base of plants regularly.","Avoid unnecessary broad-spectrum insecticide sprays.","Conserve natural enemies.","Seek local threshold-based advice."]),
      issue("Pest","Seedling","Rice Hispa","White feeding streaks and scraped patches on leaves.",["Inspect leaves for scraping and mines.","Remove badly affected leaves in small plots.","Use locally recommended control measures."])
    ]},
    { name:"Maize", icon:"🌽", issues:[
      issue("Disease","Vegetative","Turcicum Leaf Blight","Long cigar-shaped grey-green lesions that become tan or brown.",["Use resistant hybrids where suitable.","Rotate crops.","Manage infected crop residues.","Avoid prolonged leaf wetness."]),
      issue("Disease","Vegetative","Common Rust","Small raised reddish-brown pustules, often on both leaf surfaces.",["Monitor whether pustules are spreading.","Use resistant varieties where available.","Seek local advice before fungicide use."]),
      issue("Pest","Seedling","Fall Armyworm","Ragged leaf holes, window-pane feeding and sawdust-like frass inside the whorl.",["Scout the whorl for larvae and frass.","Handpick egg masses or small larvae where practical.","Follow locally approved integrated pest management advice."]),
      issue("Pest","Vegetative","Shoot Fly","The central shoot dries and can be pulled out easily. This is sometimes called dead heart.",["Monitor young plants early.","Remove affected shoots where practical.","Follow local sowing-time and IPM recommendations."])
    ]},
    { name:"Tomato", icon:"🍅", issues:[
      issue("Disease","Vegetative","Early Blight","Brown leaf spots with concentric rings, often on older lower leaves.",["Remove badly affected lower leaves.","Avoid wetting foliage.","Improve airflow.","Use locally recommended treatment only when warranted."]),
      issue("Disease","Vegetative","Bacterial Wilt","Sudden whole-plant wilting while leaves may remain green.",["Remove affected plants.","Avoid moving contaminated soil.","Use healthy seedlings.","Rotate with non-host crops."]),
      issue("Pest","Flowering","Whitefly","Tiny white insects on leaf undersides. Leaves may yellow and become sticky.",["Check leaf undersides.","Use yellow sticky traps for monitoring.","Conserve beneficial insects.","Avoid unnecessary sprays."]),
      issue("Pest","Fruiting","Fruit Borer","Larvae bore into fruits, leaving holes and frass.",["Remove and destroy bored fruits.","Use pheromone traps for monitoring where recommended.","Follow local IPM guidance."])
    ]},
    { name:"Potato", icon:"🥔", issues:[
      issue("Disease","Vegetative","Late Blight","Water-soaked dark lesions that spread quickly in cool, humid conditions. White growth may appear underneath.",["Inspect crops frequently during humid weather.","Remove infected foliage where practical.","Seek local agricultural advice quickly."]),
      issue("Disease","Vegetative","Early Blight","Dark leaf spots with target-like concentric rings, usually on older leaves.",["Rotate crops.","Manage volunteer potato plants.","Avoid prolonged leaf wetness.","Use healthy seed tubers."]),
      issue("Pest","Vegetative","Aphids","Clusters of soft-bodied insects on young shoots and leaf undersides. Leaves may curl.",["Monitor leaf undersides.","Conserve ladybirds and other natural enemies.","Use clean planting material."])
    ]},
    { name:"Banana", icon:"🍌", issues:[
      issue("Disease","Vegetative","Sigatoka Leaf Spot","Yellow streaks that develop into brown or black leaf spots.",["Remove severely affected leaves where practical.","Maintain spacing.","Maintain field sanitation.","Use locally recommended cultivars."]),
      issue("Disease","Vegetative","Panama Wilt","Older leaves yellow and collapse. Internal vascular tissue may show reddish-brown discoloration.",["Do not move suckers or soil from affected mats.","Use disease-free planting material.","Follow sanitation and quarantine guidance."]),
      issue("Pest","Fruiting","Banana Weevil","Weevil holes and tunnels in the corm or pseudostem. Plants may weaken or topple.",["Use clean planting material.","Remove infested residues.","Use recommended traps and local IPM guidance."])
    ]},
    { name:"Cotton", icon:"☁️", issues:[
      issue("Disease","Vegetative","Bacterial Blight","Angular water-soaked leaf spots, sometimes with dark veins and boll lesions.",["Use healthy seed.","Use resistant varieties where available.","Remove crop residues after harvest."]),
      issue("Pest","Flowering","Cotton Bollworm","Boreholes in squares, flowers or bolls, often with larval feeding damage.",["Scout squares and bolls regularly.","Use pheromone traps for monitoring.","Follow local economic-threshold advice."]),
      issue("Pest","Vegetative","Whitefly","White adults fly from leaf undersides. Nymphs remain attached and leaves may become sticky.",["Monitor leaf undersides.","Use traps for observation.","Conserve natural enemies.","Avoid repeated broad-spectrum sprays."])
    ]},
    { name:"Wheat", icon:"🌾", issues:[
      issue("Disease","Vegetative","Yellow Rust","Yellow-orange pustules arranged in stripes along the leaves.",["Monitor fields frequently.","Grow locally recommended resistant varieties.","Seek local advice if rust is spreading."]),
      issue("Disease","Vegetative","Loose Smut","Grain heads are replaced by dark powdery masses that later disperse.",["Use certified disease-free seed.","Use seed treatment only as locally recommended.","Choose resistant varieties where available."]),
      issue("Pest","Vegetative","Aphids","Colonies on leaves and ears. Plants may show yellowing or sticky honeydew.",["Monitor colonies and natural enemies.","Avoid spraying when beneficial insects are controlling aphids.","Use local threshold-based advice."])
    ]},
    { name:"Chilli", icon:"🌶️", issues:[
      issue("Disease","Fruiting","Anthracnose / Fruit Rot","Sunken circular fruit lesions that may develop dark spots or orange-pink spore masses.",["Remove and destroy affected fruits.","Use healthy seed.","Avoid overhead irrigation.","Improve airflow."]),
      issue("Pest","Vegetative","Thrips","Silvery feeding scars, leaf curling and distorted new growth.",["Inspect tender leaves and flowers.","Use blue sticky traps for monitoring.","Conserve natural enemies."]),
      issue("Pest","Flowering","Fruit Borer","Larvae feed inside buds and fruits. Holes and damaged fruits may drop.",["Remove infested buds and fruits.","Monitor with recommended pheromone traps.","Use local threshold-based recommendations."])
    ]}
  ];

  const pestAdvisory = {
    "Brown Planthopper": { chemical:["Buprofezin","Pymetrozine","Dinotefuran"], organic:["Neem-based azadirachtin","Conserve spiders and other natural enemies","Maintain appropriate water and nitrogen management"] },
    "Rice Hispa": { chemical:["Use a locally registered product only if recommended for rice hispa"], organic:["Neem-based products","Hand-remove badly affected leaves in small plots","Field sanitation"] },
    "Fall Armyworm": { chemical:["Chlorantraniliprole","Emamectin benzoate","Spinetoram"], organic:["Bacillus thuringiensis var. kurstaki","Neem / azadirachtin","Egg-mass removal and biological control"] },
    "Shoot Fly": { chemical:["Use a locally registered product only if recommended for maize shoot fly"], organic:["Timely sowing","Remove dead-heart affected plants where practical","Neem-based protection only where locally recommended"] },
    "Whitefly": { chemical:["Spiromesifen","Flupyradifurone","Cyantraniliprole"], organic:["Neem / azadirachtin","Beauveria bassiana","Lecanicillium lecanii","Yellow sticky traps for monitoring"] },
    "Fruit Borer": { chemical:["Emamectin benzoate","Chlorantraniliprole","Indoxacarb"], organic:["Bacillus thuringiensis var. kurstaki","Helicoverpa NPV where appropriate","Trichogramma biological control","Remove damaged fruits"] },
    "Aphids": { chemical:["Flonicamid","Imidacloprid","Thiamethoxam"], organic:["Neem / azadirachtin","Beauveria bassiana","Lecanicillium lecanii","Conserve ladybirds and lacewings"] },
    "Banana Weevil": { chemical:["Use a locally registered product only if recommended for banana weevil"], organic:["Metarhizium anisopliae","Pseudostem traps","Remove infested plant residues","Use healthy planting material"] },
    "Cotton Bollworm": { chemical:["Emamectin benzoate","Chlorantraniliprole","Indoxacarb"], organic:["Bacillus thuringiensis var. kurstaki","Helicoverpa NPV","Trichogramma biological control","Pheromone traps for monitoring"] },
    "Thrips": { chemical:["Spinetoram","Fipronil","Use only products registered for the specific crop and pest"], organic:["Beauveria bassiana","Lecanicillium lecanii","Neem-based products","Blue sticky traps for monitoring"] }
  };

  let selectedType = "Disease", selectedCrop = null, selectedIssue = null;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    }[c]));
  }

  const style = document.createElement("style");
  style.textContent = `
    .pd-head{display:flex;align-items:center;gap:10px;margin-bottom:14px}
    .pd-back{border:0;background:var(--card);border-radius:12px;padding:9px 13px;font-size:18px;color:var(--ink)}
    .pd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}
    .pd-crop{border:1px solid rgba(120,140,180,.35);background:var(--card);color:var(--ink);border-radius:15px;padding:12px 5px;min-height:100px;font-size:14px;font-weight:650}
    .pd-crop span{display:block;font-size:30px;margin-bottom:5px}
    .pd-type{background:var(--card);border:1px solid rgba(120,140,180,.35);color:var(--ink);border-radius:18px;padding:20px;text-align:left;width:100%;margin:8px 0;font-size:18px;font-weight:700}
    .pd-type small{display:block;color:var(--mute);font-size:13px;font-weight:400;margin-top:6px}
    .pd-search{width:100%;padding:13px;border:1px solid #9aa9bd;border-radius:14px;background:var(--card);color:var(--ink);font-size:15px;margin-top:12px;box-sizing:border-box}
    .pd-stage{font-weight:750;margin:20px 0 8px;color:var(--green)}
    .pd-item{display:block;width:100%;text-align:left;background:var(--card);color:var(--ink);border:1px solid rgba(120,140,180,.35);border-radius:14px;padding:13px;margin:8px 0}
    .pd-item b{display:block;margin-top:4px}
    .pd-tag{font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.4px}
    .pd-list{padding-left:20px;line-height:1.7;color:var(--ink);font-size:14px}
    .pd-note{font-size:12px;color:var(--mute);margin-top:14px}
    @media(max-width:500px){.pd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.appendChild(style);

  function header(title, subtitle, back) {
    return `<div class="pd-head"><button class="pd-back" data-pd-back="${esc(back)}">←</button><div><h2>${title}</h2><p>${subtitle || ""}</p></div></div>`;
  }

  function render(tab) {
    if (tab === "pests") {
      return `${header("Pests & Diseases","Explore common crop problems","home")}
        <button class="pd-type" data-pd-type="Pest">🐛 Pests<small>Insects and other pests that damage crops</small></button>
        <button class="pd-type" data-pd-type="Disease">🍃 Diseases<small>Fungal, bacterial and other crop diseases</small></button>
        <p class="pd-note">Choose a category, then select your crop.</p>`;
    }

    if (tab === "pdCatalog") {
      return `${header(selectedType === "Pest" ? "Select a Crop · Pests" : "Select a Crop · Diseases","Choose the crop you want to learn about","pests")}
        <input class="pd-search" id="pdSearch" placeholder="Search crops..." autocomplete="off">
        <div class="pd-grid">${catalogue.map(c => `<button class="pd-crop" data-pd-crop="${esc(c.name)}"><span>${c.icon}</span>${esc(c.name)}</button>`).join("")}</div>
        <p class="pd-note">This catalogue includes common examples for 8 crops. It is not exhaustive.</p>`;
    }

    if (tab === "pdCrop" && selectedCrop) {
      const stages = ["Seedling","Vegetative","Flowering","Fruiting","Harvesting"];
      const issues = selectedCrop.issues.filter(x => x.type === selectedType);
      return `${header(`${selectedCrop.icon} ${esc(selectedCrop.name)}`,`Common ${selectedType.toLowerCase()} problems by growth stage`,"pdCatalog")}
        ${issues.length ? stages.map(stage => {
          const list = issues.filter(x => x.stage === stage);
          if (!list.length) return "";
          return `<div class="pd-stage">${stage} Stage</div>${list.map(x => `<button class="pd-item" data-pd-issue="${esc(x.name)}"><span class="pd-tag">${esc(x.type)}</span><b>${esc(x.name)}</b><span class="pd-note">${esc(x.symptoms)}</span></button>`).join("")}`;
        }).join("") : `<p>No ${selectedType.toLowerCase()} examples added for this crop yet.</p>`}
        <p class="pd-note">Local varieties, seasons and regions can change which problems occur.</p>`;
    }

    if (tab === "pdIssue" && selectedIssue) {
      if (selectedIssue.type === "Pest") {
        const info = pestAdvisory[selectedIssue.name] || {chemical:["Ask a local agriculture officer about registered crop-specific options."],organic:["Confirm the pest and consider crop-specific biological or cultural controls."]};
        return `${header(esc(selectedIssue.name),`${esc(selectedCrop.name)} · Pest · ${esc(selectedIssue.stage)} stage`,"pdCrop")}
          <div class="card"><h3>🔍 Symptoms</h3><p>${esc(selectedIssue.symptoms)}</p></div>
          <div class="card"><h3>🧪 Chemical-control examples</h3><p class="pd-note">Research examples only. Check current registration for this exact crop and pest. These are not spray instructions.</p>
          <ul class="pd-list">${info.chemical.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <h4>☠️ Toxicity information</h4><p>Toxicity is specific to the formulated product. Check the product label and colour band:</p>
          <ul class="pd-list"><li>🔴 Red: Extremely toxic</li><li>🟡 Yellow: Highly toxic</li><li>🔵 Blue: Moderately toxic</li><li>🟢 Green: Slightly toxic</li></ul>
          <p class="pd-note">Follow label directions for protective equipment, application restrictions, re-entry interval and pre-harvest interval.</p></div>
          <div class="card"><h3>🌿 Organic &amp; Biological Alternatives</h3><ul class="pd-list">${info.organic.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="pd-note">Biological products can also affect people and non-target organisms. Use only suitable registered products and follow their labels.</p>
          <a href="https://agriplexindia.com/collections/bioinsecticides-and-pesticides" target="_blank" rel="noopener noreferrer" class="btn pri" style="display:block;text-align:center;text-decoration:none;margin-top:15px">🌱 Find Organic / Bio Products ↗</a></div>`;
      }

      return `${header(esc(selectedIssue.name),`${esc(selectedCrop.name)} · Disease · ${esc(selectedIssue.stage)} stage`,"pdCrop")}
        <div class="card"><span class="pill">Typical Symptoms</span><p style="margin-top:10px">${esc(selectedIssue.symptoms)}</p></div>
        <div class="card"><h2 style="font-size:18px">Basic Management</h2><ul class="pd-list">${selectedIssue.management.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <p class="pd-note">These are general educational pointers, not a confirmed diagnosis or pesticide prescription. Confirm the problem locally before treatment.</p>`;
    }

    return `<div class="card"><p>Page not found.</p><button class="btn sec" data-pd-back="home">Home</button></div>`;
  }

  function bind(root, go) {
    root.querySelectorAll("[data-pd-back]").forEach(button => button.addEventListener("click", () => go(button.dataset.pdBack)));
    root.querySelectorAll("[data-pd-type]").forEach(button => button.addEventListener("click", () => { selectedType = button.dataset.pdType; selectedCrop = null; selectedIssue = null; go("pdCatalog"); }));
    root.querySelectorAll("[data-pd-crop]").forEach(button => button.addEventListener("click", () => { selectedCrop = catalogue.find(c => c.name === button.dataset.pdCrop); selectedIssue = null; go("pdCrop"); }));
    root.querySelectorAll("[data-pd-issue]").forEach(button => button.addEventListener("click", () => { selectedIssue = selectedCrop.issues.find(x => x.name === button.dataset.pdIssue && x.type === selectedType); go("pdIssue"); }));
    const search = root.querySelector("#pdSearch");
    if (search) search.addEventListener("input", () => { const q = search.value.trim().toLowerCase(); root.querySelectorAll("[data-pd-crop]").forEach(button => { button.hidden = !button.dataset.pdCrop.toLowerCase().includes(q); }); });
  }

  window.PestDisease = { render, bind };
})();
