# KrishiNetra backend.  Run:  pip install fastapi uvicorn scikit-learn
#                              uvicorn backend:app --reload --port 8000
import math
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.cluster import DBSCAN

app = FastAPI(title="KrishiNetra")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

REPORTS = []  # prototype storage; later PostgreSQL + PostGIS

class Report(BaseModel):
    disease: str
    confidence: int
    lat: float
    lon: float
    ts: int
    status: str = "auto"

@app.post("/reports")
def add_report(r: Report):
    REPORTS.append(r.dict())
    return {"ok": True, "total": len(REPORTS)}

@app.get("/reports")
def list_reports():
    return REPORTS

@app.get("/outbreaks")
def outbreaks(radius_km: float = 2.0, min_reports: int = 3):
    """Same disease, 3+ reports within 2 km = flagged outbreak (DBSCAN, haversine)."""
    out = []
    for disease in {r["disease"] for r in REPORTS if r["disease"] not in ("healthy", "none", "corn_healthy")}:
        rows = [r for r in REPORTS if r["disease"] == disease and r["confidence"] >= 80]
        if len(rows) < min_reports:
            continue
        pts = [[math.radians(r["lat"]), math.radians(r["lon"])] for r in rows]
        labels = DBSCAN(eps=radius_km / 6371, min_samples=min_reports,
                        metric="haversine").fit(pts).labels_
        for c in set(labels) - {-1}:
            m = [rows[i] for i in range(len(rows)) if labels[i] == c]
            out.append({"disease": disease, "count": len(m),
                        "lat": sum(x["lat"] for x in m) / len(m),
                        "lon": sum(x["lon"] for x in m) / len(m)})
    return out