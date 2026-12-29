<div align="center">

# 🌊 P.R.A.Y.A.A.S

### Predictive Rescue & AI-Assisted Alert System

*An AI-driven flood prediction, impact analysis, and disaster management coordination platform built for high-risk regions in India.*

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/FastAPI-0.104.1-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/PyTorch-ConvLSTM_U--Net-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" alt="PyTorch" />
  <img src="https://img.shields.io/badge/SQLite-SQLAlchemy_2.0-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet" />
  <img src="https://img.shields.io/badge/Status-Prototype-F59E0B?style=for-the-badge" alt="Status: Prototype" />
</p>

</div>

---

## 📌 Project Overview

**P.R.A.Y.A.A.S** (*Predictive Rescue & AI-Assisted Alert System*) is an end-to-end disaster management and flood response coordination prototype combining:

1. **Interactive Geospatial Frontend (`frontend/`)** — A Leaflet satellite map interface focused on flood-prone Indian states (**Assam** and **Kerala**) with simulation controls, live stats scaffolding, a 4-phase response workflow panel, and a color-coded operational legend.
2. **RESTful Disaster Management Backend (`backend/`)** — A modular **FastAPI** service backed by **SQLite** (via SQLAlchemy ORM) and **Pydantic** validation for full CRUD lifecycle tracking of disaster events from prediction through resolution.
3. **Multi-Modal Deep Learning Architecture (`notebooks/`)** — A **PyTorch** prototype (`MultiModalFloodNet`) fusing **2-channel SAR imagery**, **3-channel optical imagery**, and **sequential rainfall time-series** via a **ConvLSTM U-Net** design for flood mask segmentation.

### 🎯 Target Users

* **Emergency Response Coordinators** — Tracking active/predicted disasters, severity levels, and impacted populations.
* **Field Rescue Team Leaders** — Monitoring priority response zones, evacuation corridors, and shelter locations.
* **Disaster Management Officials** — Maintaining structured historical and operational records across jurisdictions.

---

## 📸 Prototype Preview

### 1. Flood Simulation Dashboard (India Satellite View)

Main P.R.A.Y.A.A.S interface displaying the **Flood Simulation** control sidebar (`Target State`, `Simulated Rainfall`, `Simulate Flood Event`), live status indicator, **Esri World Imagery** satellite basemap, India States GeoJSON overlay highlighting high-risk focus states (**Assam** and **Kerala**), and the floating operational legend.

![P.R.A.Y.A.A.S Flood Simulation Dashboard](images/prototype_dashboard.png)

### 2. Active 4-Phase Flood Simulation (Assam — 280 mm/day)

Full client-side scenario walkthrough with all 4 phases executed (**Predict Flood → Impact Analysis → Prioritize Zones → Rescue Routes**), displaying live simulated metrics (`HIGH` risk, `1,769 km²`, `242,350` population, `4` priority zones), timestamped event log, and all 6 color-coded Leaflet operational layers along the Brahmaputra corridor.

![P.R.A.Y.A.A.S Active 4-Phase Flood Simulation](images/prototype_simulation.png)

### 3. Regional Focus & Interactive State Overlay (Assam)

Zoomed-in view of **Assam** illustrating high-risk boundary highlighting over satellite terrain with interactive Leaflet GeoJSON popups.

![P.R.A.Y.A.A.S Assam Focus View](images/prototype_assam_focus.png)

### 4. FastAPI Interactive Documentation (Swagger UI)

Auto-generated OpenAPI 3.1 Swagger UI served at `/docs`, exposing all disaster lifecycle CRUD endpoints, health checks, and Pydantic request/response schemas.

![FastAPI Swagger UI](images/api_swagger_docs.png)

---

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    P.R.A.Y.A.A.S PROTOTYPE ARCHITECTURE                 │
├──────────────────────────┬──────────────────────────────────────────────┤
│  Presentation Layer      │  HTML5 / CSS3 / Vanilla JS + Leaflet 1.9.4   │
│  (frontend/)             │  Esri World Imagery + India States GeoJSON   │
├──────────────────────────┼──────────────────────────────────────────────┤
│  API Service Layer       │  FastAPI + Uvicorn + CORS Middleware         │
│  (backend/main.py)       │  Serves /static UI, /docs, /redoc & /health  │
├──────────────────────────┼──────────────────────────────────────────────┤
│  Domain & Validation     │  Pydantic v2 Schemas + REST Router           │
│  (schemas.py / routers/) │  /api/v1/disasters (CRUD + Query Filters)    │
├──────────────────────────┼──────────────────────────────────────────────┤
│  Persistence Layer       │  SQLAlchemy 2.0 ORM + SQLite                 │
│  (database.py / models)  │  Disaster Lifecycle & Impact Records         │
├──────────────────────────┼──────────────────────────────────────────────┤
│  AI / ML Research Layer  │  PyTorch MultiModalFloodNet (Notebooks)      │
│  (notebooks/)            │  SAR + Optical Encoders + Rainfall ConvLSTM  │
└──────────────────────────┴──────────────────────────────────────────────┘
```

### AI Model Flow (`MultiModalFloodNet`)

```text
2-Ch SAR Input ───────► DoubleConv(2 → 64) ──► MaxPool2d(2) ─┐
3-Ch Optical Input ───► DoubleConv(3 → 64) ──► MaxPool2d(2) ─┼─► Concat (144 ch)
Rainfall Sequence ────► ConvLSTMCell(1 → 16) ► MaxPool2d(2) ─┘        │
                                                                      ▼
                                                         Bottleneck DoubleConv(144 → 256, drop=0.5)
                                                                      │
                                                                      ▼
                                                         ConvTranspose2d(256 → 128, k=2, s=2)
                                                                      │
                                                                      ▼
                                                         Decoder DoubleConv(128 → 64, drop=0.2)
                                                                      │
                                                                      ▼
                                                         Conv2d(64 → 1, k=1) → Flood Mask Logits
```

---

## 🚀 Key Features

* **Interactive Geospatial Map** — Satellite imagery basemap with GeoJSON boundaries for Indian states, high-risk highlighting for **Assam** and **Kerala**, and clickable state popups.
* **Simulation Control Sidebar** — Target state dropdown (`Assam`, `Kerala`) with smooth map transitions, live rainfall intensity slider (`50–350 mm/day`, default `200 mm/day`), and `Simulate Flood Event` trigger.
* **4-Phase Interactive Response Workflow** — Sequential prototype workflow (`1. Predict Flood`, `2. Impact Analysis`, `3. Prioritize Zones`, `4. Rescue Routes`) with live KPI cards, completion tracking, timestamped event log, and layer rendering across all 6 legend categories.
* **Operational Map Legend** — Visual key for Predicted Flood Zones, Affected Population, Priority Response Zones, Evacuation Routes, Safe Zones/Shelters, and Rescue Teams.
* **Disaster CRUD REST API** — Full Create, Read, Update, Delete lifecycle endpoints with pagination and multi-parameter filtering.
* **Multi-Type & Lifecycle Tracking** — Supports 10 disaster types (`earthquake`, `flood`, `hurricane`, `wildfire`, `tornado`, `tsunami`, `volcanic`, `drought`, `landslide`, `other`), 4 severity levels (`low`, `moderate`, `high`, `critical`), and 4 lifecycle states (`predicted`, `active`, `contained`, `resolved`).
* **Impact & Geolocation Metadata** — Tracks latitude/longitude coordinates, affected population, estimated damage, and prediction/start/resolution timestamps.
* **Auto-Generated API Docs** — Built-in Swagger UI (`/docs`) and ReDoc (`/redoc`) powered by FastAPI.
* **Multi-Modal ML Validation Notebooks** — Side-by-side satellite/mask inspection utility and PyTorch ConvLSTM U-Net architecture prototype with `BatchNorm2d` and `Dropout2d` regularization.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Backend** | Python 3.9+, FastAPI `0.104.1`, Uvicorn, Pydantic v2, pydantic-settings |
| **Database** | SQLite, SQLAlchemy `2.0.23` |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript, Leaflet `1.9.4`, Esri World Imagery, Google Fonts (Inter) |
| **AI / ML (Notebooks)** | PyTorch (`torch.nn`), Matplotlib, Pillow (PIL), Jupyter Notebook |
| **Auth / Utilities** | `python-jose[cryptography]`, `passlib[bcrypt]`, `python-dotenv`, `python-multipart` |
| **API Docs** | OpenAPI 3.1 (Swagger UI & ReDoc) |

---

## 📁 Repository Structure

```text
PRAYAAS/
│
├── backend/
│   ├── __init__.py
│   ├── main.py                      # FastAPI entry point, CORS, static mount & routes
│   ├── config.py                    # Pydantic BaseSettings configuration
│   ├── database.py                  # SQLAlchemy engine, SessionLocal & get_db()
│   ├── models.py                    # Disaster ORM model & enums
│   ├── schemas.py                   # Pydantic request/response schemas
│   ├── requirements.txt             # Pinned Python backend dependencies
│   └── routers/
│       ├── __init__.py
│       └── disasters.py             # /api/v1/disasters CRUD endpoints
│
├── frontend/
│   ├── index.html                   # P.R.A.Y.A.A.S dashboard layout & controls
│   ├── style.css                    # Responsive sidebar, cards, legend & UI styling
│   └── app.js                       # Leaflet map initialization & India GeoJSON layer
│
├── notebooks/
│   ├── 01_Data_Exploration.ipynb    # Visual inspection of satellite RGB & flood masks
│   └── 02_Model_Architecture.ipynb  # MultiModalFloodNet (ConvLSTM U-Net) definition
│
├── images/
│   ├── prototype_dashboard.png      # Main dashboard screenshot
│   ├── prototype_simulation.png     # Active 4-phase flood simulation screenshot
│   ├── prototype_assam_focus.png    # Assam GeoJSON focus & popup screenshot
│   └── api_swagger_docs.png         # FastAPI Swagger UI screenshot
│
└── README.md                        # Project documentation
```

---

## ▶️ Quickstart & Running Locally

### Prerequisites

* **Python 3.9+** and `pip`
* Internet access for Leaflet CDN, Esri satellite tiles, and the India states GeoJSON overlay
* *(Optional for notebooks)* PyTorch, Matplotlib, Pillow, and Jupyter

### 1. Clone the Repository

```bash
git clone https://github.com/shrivaradb/PRAYAAS.git
cd PRAYAAS
```

### 2. Create & Activate a Virtual Environment

* **Windows (PowerShell):**
  ```powershell
  python -m venv venv
  venv\Scripts\Activate.ps1
  ```
* **Linux / macOS:**
  ```bash
  python -m venv venv
  source venv/bin/activate
  ```

### 3. Install Backend Dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. (Optional) Configure Environment Variables

All settings in `backend/config.py` come with working local defaults (SQLite DB at `./disaster_management.db`). To override them, create a `.env` file in the project root:

```env
DATABASE_URL=sqlite:///./disaster_management.db
SECRET_KEY=replace-with-a-secure-secret-key
ALLOWED_ORIGINS=["http://localhost:3000","http://localhost:8000"]
DEBUG=False
```

### 5. Launch the Application

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Once running, open:

| Interface | URL |
| :--- | :--- |
| **P.R.A.Y.A.A.S Web Dashboard** | `http://127.0.0.1:8000/` *(redirects to `/static/index.html`)* |
| **Swagger UI (Interactive API Docs)** | `http://127.0.0.1:8000/docs` |
| **ReDoc API Documentation** | `http://127.0.0.1:8000/redoc` |
| **Health Check** | `http://127.0.0.1:8000/health` |

---

## 🔌 API Reference

### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Redirects to `/static/index.html` (P.R.A.Y.A.A.S frontend) |
| `GET` | `/health` | Returns `{"status": "healthy"}` |
| `POST` | `/api/v1/disasters/` | Create a new disaster record (`201 Created`) |
| `GET` | `/api/v1/disasters/` | List disasters (supports `skip`, `limit`, `disaster_type`, `severity`, `status_filter`) |
| `GET` | `/api/v1/disasters/{disaster_id}` | Retrieve a single disaster record by ID |
| `PUT` | `/api/v1/disasters/{disaster_id}` | Partially update an existing disaster record |
| `DELETE` | `/api/v1/disasters/{disaster_id}` | Delete a disaster record (`204 No Content`) |

### Example Requests

#### Create a Disaster Record

```bash
curl -X POST "http://127.0.0.1:8000/api/v1/disasters/" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Brahmaputra Valley Flood",
    "disaster_type": "flood",
    "severity": "high",
    "location": "Assam, India",
    "latitude": 26.2006,
    "longitude": 92.9376,
    "description": "Heavy monsoon rainfall forecast exceeding 200 mm/day",
    "affected_population": 250000,
    "estimated_damage": 15000000.0,
    "status": "predicted"
  }'
```

#### Filter Active High-Severity Floods

```bash
curl "http://127.0.0.1:8000/api/v1/disasters/?disaster_type=flood&severity=high&status_filter=active&skip=0&limit=50"
```

#### Update Disaster Status

```bash
curl -X PUT "http://127.0.0.1:8000/api/v1/disasters/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "active",
    "affected_population": 320000
  }'
```

---

## 🗄️ Database Schema

### `disasters` Table

| Field | Type | Constraints / Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `Integer` | Primary Key, Indexed | Unique record identifier |
| `name` | `String(255)` | Not Null, Indexed | Disaster event name |
| `disaster_type` | `Enum` | Not Null | `earthquake`, `flood`, `hurricane`, `wildfire`, `tornado`, `tsunami`, `volcanic`, `drought`, `landslide`, `other` |
| `severity` | `Enum` | Not Null | `low`, `moderate`, `high`, `critical` |
| `status` | `Enum` | Default: `predicted` | `predicted`, `active`, `contained`, `resolved` |
| `location` | `String(500)` | Not Null | Human-readable location |
| `latitude` | `Float` | Nullable | Geographic latitude |
| `longitude` | `Float` | Nullable | Geographic longitude |
| `description` | `Text` | Nullable | Detailed event notes |
| `affected_population` | `Integer` | Default: `0` | Estimated people affected |
| `estimated_damage` | `Float` | Default: `0.0` | Estimated monetary damage |
| `predicted_at` | `DateTime` | Nullable | Prediction timestamp |
| `started_at` | `DateTime` | Nullable | Event start timestamp |
| `resolved_at` | `DateTime` | Nullable | Resolution timestamp |
| `created_at` | `DateTime` | Default: `utcnow` | Record creation timestamp |
| `updated_at` | `DateTime` | On Update: `utcnow` | Last update timestamp |

---

## 🚧 Current Prototype Status & Roadmap

This repository represents an early working prototype. Below is a clear breakdown of what is currently implemented versus what is planned next:

### ✅ Implemented
* Modular FastAPI backend with SQLite persistence, Pydantic v2 validation, CORS, and OpenAPI docs.
* Full `/api/v1/disasters/` CRUD API with query filtering and pagination.
* Interactive Leaflet web dashboard serving Esri World Imagery satellite tiles and India state GeoJSON boundaries highlighting **Assam** and **Kerala**.
* Fully wired client-side simulation controls (`state-select`, live `rain-slider` readout, `simulate-btn`, KPI cards, 4-phase buttons, timestamped event log, and Leaflet overlays for all 6 legend categories) verified with zero console errors.
* Side-by-side satellite/mask visualization helper (`01_Data_Exploration.ipynb`) and `MultiModalFloodNet` PyTorch module definition (`02_Model_Architecture.ipynb`).

### 🔜 Known Limitations & Planned Work
* **Client-Side Demo Simulation:** The 4-phase frontend workflow uses illustrative client-side scenario metrics and coordinates (scaled by target state and rainfall intensity) rather than live backend ML inference or real-time geospatial feeds.
* **Trained ML Pipeline & Weights:** `MultiModalFloodNet` defines the architecture only; dataset ingestion, training scripts, evaluation metrics, and saved model weights are not yet included.
* **End-to-End Integration:** Connect the frontend simulation workflow and backend API with live model inference endpoints, rescue routing, and shelter/resource allocation layers.
* **Security & Auth:** Implement JWT authentication endpoints using the installed `python-jose` / `passlib` dependencies and restrict CORS/secrets for production deployments.
* **Automated Testing:** Add unit and API integration tests (`pytest`).

---

## 🔒 Security Considerations

* Override the default `SECRET_KEY` via environment variables before any non-local deployment.
* Configure `ALLOWED_ORIGINS` strictly for trusted frontend domains.
* Enable HTTPS and add authentication/authorization middleware before exposing disaster records publicly.

---

## 👨‍💻 Repository & Links

* **Repository:** [shrivaradb/PRAYAAS](https://github.com/shrivaradb/PRAYAAS)
* **Upstream Origin:** [Versannon/project-p.r.a.y.a.a.s](https://github.com/Versannon/project-p.r.a.y.a.a.s)
* **GitHub Profile:** [Shrivarad Bhagwatikar (@shrivaradb)](https://github.com/shrivaradb)

---

## 📄 License

Copyright © 2026 P.R.A.Y.A.A.S — Disaster Management System Prototype.
