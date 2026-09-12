# Disaster Management System

AI-driven disaster management and emergency response coordination platform that enables proactive protection through predictive intelligence and automated coordination.

## Product Vision

Create a global standard for disaster management where AI-driven predictive intelligence and automated coordination enable proactive protection, transforming emergency response into orchestrated precision that builds disaster-resilient communities and saves thousands of lives annually.

## Target Audience

- **Emergency Response Coordinators**: Managing disaster operations and resource allocation
- **Field Rescue Team Leaders**: Executing ground operations and coordinating rescue efforts
- **Government Disaster Management Officials**: Overseeing policy and resource allocation across agencies and jurisdictions

## Core Features

- **Disaster CRUD Operations**: Create, read, update, and delete disaster records
- **Disaster Tracking**: Monitor disaster events from prediction through resolution
- **Multi-type Support**: Track earthquakes, floods, hurricanes, wildfires, and more
- **Severity Classification**: Categorize disasters by severity levels (low, moderate, high, critical)
- **Status Management**: Track disaster lifecycle (predicted, active, contained, resolved)
- **Location Tracking**: Geographic coordinates and location information
- **Impact Assessment**: Track affected population and estimated damage

## Technology Stack

- **Backend Framework**: FastAPI (Python)
- **Database**: SQLite (SQLAlchemy ORM)
- **API Documentation**: OpenAPI/Swagger (auto-generated)
- **Validation**: Pydantic
- **Architecture**: Modular Monolith

## Prerequisites

- Python 3.9 or higher
- pip (Python package manager)

## Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Create a virtual environment**:
```bash
python -m venv venv
```

3. **Activate the virtual environment**:
   - On Linux/Mac:
     ```bash
     source venv/bin/activate
     ```
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```

4. **Install dependencies**:
```bash
pip install -r backend/requirements.txt
```

5. **Set up environment variables**:
```bash
cp .env.example .env
```
Edit `.env` file and update the configuration values as needed.

## Running the Application

### Development Mode

Run the application with auto-reload enabled:

```bash
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API Base URL**: http://localhost:8000
- **Interactive API Documentation (Swagger UI)**: http://localhost:8000/docs
- **Alternative API Documentation (ReDoc)**: http://localhost:8000/redoc

### Production Mode

For production deployment:

```bash
uvicorn backend.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Endpoints

### Health Check
- `GET /` - Root endpoint with API information
- `GET /health` - Health check endpoint

### Disasters Management
- `POST /api/v1/disasters/` - Create a new disaster record
- `GET /api/v1/disasters/` - List all disasters (with optional filters)
- `GET /api/v1/disasters/{disaster_id}` - Get a specific disaster
- `PUT /api/v1/disasters/{disaster_id}` - Update a disaster record
- `DELETE /api/v1/disasters/{disaster_id}` - Delete a disaster record

### Query Parameters for Listing
- `skip`: Number of records to skip (pagination)
- `limit`: Maximum number of records to return
- `disaster_type`: Filter by disaster type (earthquake, flood, hurricane, etc.)
- `severity`: Filter by severity (low, moderate, high, critical)
- `status_filter`: Filter by status (predicted, active, contained, resolved)

## Example API Usage

### Create a Disaster

```bash
curl -X POST "http://localhost:8000/api/v1/disasters/" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Hurricane Delta",
    "disaster_type": "hurricane",
    "severity": "high",
    "location": "Gulf Coast, USA",
    "latitude": 29.7604,
    "longitude": -95.3698,
    "description": "Category 4 hurricane approaching Gulf Coast",
    "affected_population": 500000,
    "estimated_damage": 2500000000.0,
    "status": "predicted"
  }'
```

### List All Disasters

```bash
curl -X GET "http://localhost:8000/api/v1/disasters/"
```

### Get a Specific Disaster

```bash
curl -X GET "http://localhost:8000/api/v1/disasters/1"
```

### Update a Disaster

```bash
curl -X PUT "http://localhost:8000/api/v1/disasters/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "active",
    "affected_population": 750000
  }'
```

### Delete a Disaster

```bash
curl -X DELETE "http://localhost:8000/api/v1/disasters/1"
```

## Project Structure

```
.
├── backend/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Configuration management
│   ├── database.py          # Database connection and session
│   ├── models.py            # SQLAlchemy database models
│   ├── schemas.py           # Pydantic schemas for validation
│   └── routers/
│       ├── __init__.py
│       └── disasters.py     # Disaster management endpoints
├── .env.example             # Environment variables template
├── README.md                # This file
└── requirements.txt         # Python dependencies
```

## Database Schema

### Disaster Model

| Field | Type | Description |
|-------|------|-------------|
| id | Integer | Primary key |
| name | String | Disaster name |
| disaster_type | Enum | Type of disaster |
| severity | Enum | Severity level |
| status | Enum | Current status |
| location | String | Location description |
| latitude | Float | Geographic latitude |
| longitude | Float | Geographic longitude |
| description | Text | Detailed description |
| affected_population | Integer | Number of people affected |
| estimated_damage | Float | Estimated damage in USD |
| predicted_at | DateTime | Prediction timestamp |
| started_at | DateTime | Start timestamp |
| resolved_at | DateTime | Resolution timestamp |
| created_at | DateTime | Record creation timestamp |
| updated_at | DateTime | Last update timestamp |

## Environment Variables

See `.env.example` for all available configuration options:

- `DATABASE_URL`: Database connection string
- `SECRET_KEY`: Secret key for security features
- `ALLOWED_ORIGINS`: CORS allowed origins
- `DEBUG`: Enable/disable debug mode

## Development

### Code Quality

The codebase follows these principles:
- Clear separation of concerns (routes, models, schemas, config)
- Comprehensive error handling and logging
- Input validation using Pydantic
- RESTful API design
- OpenAPI documentation

### Adding New Features

1. Define models in `backend/models.py`
2. Create Pydantic schemas in `backend/schemas.py`
3. Implement routes in `backend/routers/`
4. Register routers in `backend/main.py`

## Security Considerations

- Change `SECRET_KEY` in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Configure CORS appropriately
- Implement authentication/authorization as needed

## License

Copyright © 2026 Disaster Management System

## Support

For issues and questions, please refer to the API documentation at `/docs` endpoint.
