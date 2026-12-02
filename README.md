🌿 KrishiNetra

**Scan the leaf. Save the crop.**

KrishiNetra is an offline-first, multilingual web app that helps Indian farmers identify crop leaf diseases from a phone photo and get clear, practical advice, in **English, हिन्दी and ಕನ್ನಡ**. The AI model runs **on the phone itself**, so a diagnosis works even with no network.

<!-- Add screenshots here, e.g.
<p align="center">
  <img src="docs/home.png" width="230">
  <img src="docs/scan.png" width="230">
  <img src="docs/result.png" width="230">
</p>
-->

---

## ✨ Features

| | Feature | Details |
|---|---|---|
| 📷 | **On-device leaf scan** | Take or upload a photo; a TensorFlow.js model classifies it in the browser (no server round-trip). |
| 🍅 🌽 | **Tomato and corn models** | Two separate image models, chosen with a Tomato / Corn switch on the Scan screen. |
| 🚦 | **Traffic-light results** | Red / yellow / green verdict, confidence bar, and a short "What to do" list. |
| 👨‍🌾 | **Low-confidence safety net** | Results under **80 %** confidence are flagged for review by an agri officer instead of being presented as certain. |
| 🔊 | **Voice read-out** | Results are read aloud in the chosen language (Web Speech API), for low-literacy users. |
| 🌐 | **3 languages** | English, Hindi and Kannada across the whole interface. |
| 📴 | **Offline queue** | Reports are saved locally and synced to the backend automatically when the phone is back online. |
| 🗺️ | **Outbreak detection** | Backend clusters nearby reports of the same disease (DBSCAN, haversine) and flags 3+ reports within 2 km. |
| 🌿 | **Organic cure guide** | Step-by-step organic treatment and prevention tips (tomato results). |
| 🐛 | **Pests & Diseases catalogue** | Browsable guide by crop and growth stage, with prevention and management pointers. |
| 🧪 | **Pesticide guide** | Common pesticides with toxicity class and bee / fish warnings, plus organic alternatives. |
| 🌦️ | **Weather and spraying window** | 7-day forecast with spraying-condition guidance, via Open-Meteo (cached for offline use). |
| 🤖 | **Krishi Mitra chatbot** | Gemini-powered farming assistant (English / Hindi / Kannada) with built-in offline guidance. |

---

## 🧠 How it works

```mermaid
flowchart LR
    A[Farmer takes a leaf photo] --> B[TensorFlow.js model<br/>runs on the phone]
    B --> C{Confidence ≥ 80%?}
    C -- Yes --> D[Diagnosis + what to do<br/>+ voice read-out]
    C -- No --> E[Flagged for agri officer review]
    D --> F[Report saved offline queue]
    E --> F
    F -- when online --> G[FastAPI /reports]
    G --> H[DBSCAN outbreak detection]
```

### Models

Both models were trained with [Teachable Machine](https://teachablemachine.withgoogle.com/) (image project, 224 × 224 input) and exported for TensorFlow.js. They live in `models/` and are loaded from the app's own files.

| Model | Folder | Classes |
|---|---|---|
| Tomato | `models/tomato/` | Leaf curl · Leaf blight · Healthy · Not a leaf |
| Corn (maize) | `models/corn/` | Healthy · Grey leaf spot · Common rust · Northern leaf blight · Not a leaf |

Each model includes a **"not a leaf"** class so random photos are rejected instead of being forced into a disease.

---

## 🛠️ Tech stack

- **Frontend:** HTML, CSS and vanilla JavaScript (single-page, mobile-first)
- **AI in the browser:** TensorFlow.js 1.3.1 + `@teachablemachine/image` 0.8.4 (bundled in `lib/`, so no CDN is needed)
- **Image analysis (experimental):** OpenCV.js
- **Backend:** Python, FastAPI, scikit-learn (DBSCAN)
- **Chatbot:** Google Gemini API via the `google-genai` SDK
- **Weather:** Open-Meteo (free, no API key)

---

## 📁 Project structure

```
krishinetra/
├── Krishinetra.html        # The app: screens, translations, scan flow, offline sync
├── models/
│   ├── tomato/             # model.json, weights.bin, metadata.json
│   └── corn/               # model.json, weights.bin, metadata.json
├── lib/
│   ├── tf.min.js                       # TensorFlow.js
│   ├── teachablemachine-image.min.js   # Teachable Machine helper
│   └── opencv.js                       # OpenCV.js (severity estimation)
├── js/
│   ├── pests-disease.js    # Pests & Diseases catalogue
│   ├── severity.js         # Corn rust severity estimator (experimental)
│   └── severityDatabase.js # Severity thresholds and recommendations
├── organic.js              # Organic cure guide
├── pesticides.js           # Pesticide guide
├── weather.js              # Weather + spraying window
├── chatbot.js              # Krishi Mitra chat widget
├── market.js               # Crop-protection marketplace module (not yet wired in)
├── backend.py              # Reports + outbreak detection API (FastAPI)
├── server.py               # Chatbot API (FastAPI + Gemini)
├── severity-test.html      # Standalone page to try the severity estimator
└── .env                    # Your secrets (never commit this)
```

---

## 🚀 Getting started

### 1. Clone

```bash
git clone https://github.com/<your-username>/krishinetra.git
cd krishinetra
```

### 2. Install backend dependencies (Python 3.10+)

```bash
pip install fastapi uvicorn scikit-learn python-dotenv google-genai
```

### 3. Configure the chatbot

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
FRONTEND_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
```

Get a key from [Google AI Studio](https://aistudio.google.com/). `.env` is already in `.gitignore`. **Never commit your key.**

### 4. Start the frontend

Serve the folder over HTTP. Opening the HTML file directly (`file://`) will **not** work, because browsers block loading the model files that way.

- **VS Code:** right-click `Krishinetra.html` → *Open with Live Server* (port 5500), or
- **Python:** `python -m http.server 5500`, then open `http://localhost:5500/Krishinetra.html`

The scan, weather, guides and organic features work with just this step.

### 5. Start the backends (optional)

**Reports and outbreak detection:**

```bash
uvicorn backend:app --reload --port 8000
```

**Chatbot:**

```bash
uvicorn server:app --port 8001
```

Both default to port 8000, so run the chatbot on 8001 and point the frontend at it by adding this line **before** the `<script src="chatbot.js">` tag in `Krishinetra.html`:

```html
<script>window.KRISHI_CHAT_URL = "http://127.0.0.1:8001/api/chat";</script>
```

Without a backend the chatbot falls back to built-in offline guidance, and reports stay in the offline queue until a server is available.

---

## 🔌 API reference

### `backend.py`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/reports` | Save a scan report `{disease, confidence, lat, lon, ts, status}` |
| `GET` | `/reports` | List all saved reports |
| `GET` | `/outbreaks?radius_km=2&min_reports=3` | Clusters of the same disease (confidence ≥ 80 %) within the radius |

### `server.py`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/chat` | `{message, language: en/hi/kn, diagnosis, history}` → `{answer}` |

The chatbot treats the scan result as an *unverified prediction*, avoids inventing pesticide doses, and prefers integrated pest management and local extension advice.

---

## ⚠️ Current limitations and roadmap

- [ ] The **Outbreak Map** screen currently shows **sample data**; connect it to `GET /outbreaks`.
- [ ] Reports use **demo coordinates**; switch to real GPS location.
- [ ] Reports are held **in memory** on the server; move to PostgreSQL + PostGIS.
- [ ] **Organic cure** content exists for tomato only; add corn remedies.
- [ ] Connect the **corn rust severity** estimator (`js/severity.js`) to the scan result.
- [ ] Wire in the marketplace module (`market.js`).
- [ ] Add a service worker so the whole app (not just scanning) installs and loads offline.
- [ ] Expand to more crops and diseases, and evaluate the models on field photos.

---

## ⚕️ Disclaimer

KrishiNetra gives **AI-based predictions, not a confirmed diagnosis**. Results can be wrong, especially with unclear photos or diseases the models were not trained on. Pesticide and treatment information is general guidance only. Always confirm with your local agricultural officer or extension service before spraying.

---

## 📄 License

Add a license of your choice (for example MIT) and place it in a `LICENSE` file.

## 🙌 Author

Built by **&lt;your name / team&gt;**. Contributions and suggestions are welcome. Open an issue or pull request.
