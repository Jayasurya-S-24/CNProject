# Complete API Routes Documentation - Smart Mall Management System

## Base URL
```
http://localhost:5000
```

***

## 🔐 Authentication Routes

### 1. Login
**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive JWT token

**Authentication:** None (public)

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Success Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1",
    "username": "admin",
    "role": "admin",
    "email": "admin@smartmall.com",
    "lastLogin": "2025-11-12T15:30:00"
  },
  "message": "Login successful"
}
```

**Error Responses:**
- `400`: Missing username or password
- `401`: Invalid credentials

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

***

### 2. Get Current User
**Endpoint:** `GET /api/auth/me`

**Description:** Get information about currently logged-in user

**Authentication:** JWT Required

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200):**
```json
{
  "id": "1",
  "username": "admin",
  "role": "admin",
  "email": "admin@smartmall.com",
  "phone": "+1234567890",
  "lastLogin": "2025-11-12T15:30:00"
}
```

**Error Responses:**
- `401`: Missing or invalid token
- `404`: User not found

**Example (cURL):**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

***

### 3. Register User
**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Authentication:** None (public)

**Request Body:**
```json
{
  "username": "newuser",
  "password": "password123",
  "role": "viewer",
  "email": "user@example.com",
  "phone": "+1234567890"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully"
}
```

**Error Responses:**
- `400`: Missing username/password or username already exists

***

## 📡 Network Metrics Routes

### 4. Get Latest Network Metrics
**Endpoint:** `GET /api/network/metrics`

**Description:** Get current network performance metrics

**Authentication:** JWT Required

**Success Response (200):**
```json
{
  "throughput": 250.5,
  "latency": 15.2,
  "connectedDevices": 150,
  "signalStrength": 85.3,
  "bandwidthUsage": 65.5,
  "timestamp": "2025-11-12T15:30:00"
}
```

**Example (cURL):**
```bash
curl -X GET http://localhost:5000/api/network/metrics \
  -H "Authorization: Bearer YOUR_TOKEN"
```

***

### 5. Get Network Metrics History
**Endpoint:** `GET /api/network/metrics/history`

**Description:** Get historical network metrics

**Authentication:** JWT Required

**Query Parameters:**
- `hours` (optional): Number of hours of history (default: 24)

**Example URL:**
```
GET /api/network/metrics/history?hours=12
```

**Success Response (200):**
```json
[
  {
    "throughput": 250.5,
    "latency": 15.2,
    "connectedDevices": 150,
    "signalStrength": 85.3,
    "bandwidthUsage": 65.5,
    "timestamp": "2025-11-12T14:30:00"
  },
  {
    "throughput": 280.1,
    "latency": 12.8,
    "connectedDevices": 165,
    "signalStrength": 87.2,
    "bandwidthUsage": 70.2,
    "timestamp": "2025-11-12T15:00:00"
  }
]
```

***

### 6. Get Zone Metrics
**Endpoint:** `GET /api/network/zones`

**Description:** Get network metrics for all zones in the mall

**Authentication:** JWT Required

**Success Response (200):**
```json
[
  {
    "id": "food-court",
    "name": "Food Court",
    "floor": 2,
    "throughput": 150.0,
    "latency": 15.0,
    "deviceCount": 45,
    "signalStrength": 85.0,
    "coordinates": {
      "x": 300,
      "y": 200
    },
    "status": "active",
    "updatedAt": "2025-11-12T15:30:00"
  },
  {
    "id": "retail-north",
    "name": "Retail North Wing",
    "floor": 1,
    "throughput": 180.0,
    "latency": 18.0,
    "deviceCount": 34,
    "signalStrength": 78.0,
    "coordinates": {
      "x": 150,
      "y": 250
    },
    "status": "active",
    "updatedAt": "2025-11-12T15:30:00"
  }
]
```

***

## 📱 Device Management Routes

### 7. Get Connected Devices
**Endpoint:** `GET /api/devices/connected`

**Description:** Get all devices currently connected to the network

**Authentication:** JWT Required

**Success Response (200):**
```json
[
  {
    "id": "dev-001",
    "deviceName": "Customer Phone 1",
    "type": "smartphone",
    "location": "Food Court",
    "signalStrength": 85.5,
    "dataUsage": 125.3,
    "ipAddress": "192.168.1.100",
    "macAddress": "AA:BB:CC:DD:EE:FF",
    "connectedAt": "2025-11-12T14:00:00",
    "lastSeen": "2025-11-12T15:30:00"
  }
]
```

***

### 8. Get IoT Devices
**Endpoint:** `GET /api/iot/devices`

**Description:** Get all IoT devices (cameras, sensors, lights, etc.)

**Authentication:** JWT Required

**Success Response (200):**
```json
[
  {
    "id": "cam-001",
    "name": "Security Camera #1",
    "type": "camera",
    "status": "online",
    "location": "Main Entrance",
    "zoneId": "main-entrance",
    "firmwareVersion": "2.1.5",
    "batteryLevel": null,
    "lastSeen": "2025-11-12T15:30:00",
    "data": {
      "recording": true,
      "fps": 30,
      "resolution": "1080p"
    }
  },
  {
    "id": "temp-001",
    "name": "Temperature Sensor #1",
    "type": "sensor",
    "status": "online",
    "location": "Food Court",
    "zoneId": "food-court",
    "firmwareVersion": "1.0.3",
    "batteryLevel": 95,
    "lastSeen": "2025-11-12T15:30:00",
    "data": {
      "temperature": 22.5,
      "humidity": 45.2,
      "airQuality": 85
    }
  }
]
```

***

### 9. Control IoT Device
**Endpoint:** `POST /api/iot/devices/<device_id>/control`

**Description:** Control an IoT device (toggle, update settings)

**Authentication:** JWT Required

**Role Required:** `admin` or `operator`

**URL Parameter:**
- `device_id`: The ID of the device (e.g., "cam-001")

**Request Body (Toggle):**
```json
{
  "action": "toggle"
}
```

**Request Body (Update Settings):**
```json
{
  "action": "update_settings",
  "parameters": {
    "brightness": 80,
    "temperature": 24
  }
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Device cam-001 updated successfully"
}
```

**Error Responses:**
- `401`: Not authenticated
- `403`: Insufficient permissions (not admin/operator)

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/iot/devices/cam-001/control \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"action":"toggle"}'
```

***

## 🚨 Alert Routes

### 10. Get Alerts
**Endpoint:** `GET /api/alerts`

**Description:** Get system alerts

**Authentication:** JWT Required

**Query Parameters:**
- `limit` (optional): Number of alerts to return (default: 50)
- `resolved` (optional): Filter by resolved status ("true" or "false")

**Example URLs:**
```
GET /api/alerts
GET /api/alerts?limit=10
GET /api/alerts?resolved=false
GET /api/alerts?limit=20&resolved=true
```

**Success Response (200):**
```json
[
  {
    "id": "alert-1699876543-1234",
    "type": "warning",
    "severity": "medium",
    "title": "High Network Latency",
    "message": "Network latency in Food Court zone has exceeded 25ms",
    "source": "network",
    "timestamp": "2025-11-12T15:00:00",
    "resolved": false,
    "resolvedAt": null,
    "resolvedBy": null
  },
  {
    "id": "alert-1699876543-5678",
    "type": "error",
    "severity": "high",
    "title": "Device Offline",
    "message": "Camera cam-003 has gone offline",
    "source": "device",
    "timestamp": "2025-11-12T14:30:00",
    "resolved": true,
    "resolvedAt": "2025-11-12T15:15:00",
    "resolvedBy": "admin"
  }
]
```

***

## ❤️ Health Check Route

### 11. Health Check
**Endpoint:** `GET /api/health`

**Description:** Check if the API is running

**Authentication:** None (public)

**Success Response (200):**
```json
{
  "status": "healthy",
  "timestamp": "2025-11-12T15:30:00",
  "version": "2.0.0",
  "database": "connected"
}
```

**Example (cURL):**
```bash
curl http://localhost:5000/api/health
```

***

## 📊 Complete API Summary Table

| # | Endpoint | Method | Auth | Role | Description |
|---|----------|--------|------|------|-------------|
| 1 | `/api/auth/login` | POST | ❌ | - | User login |
| 2 | `/api/auth/me` | GET | ✅ | - | Get current user |
| 3 | `/api/auth/register` | POST | ❌ | - | Register new user |
| 4 | `/api/network/metrics` | GET | ✅ | - | Latest network metrics |
| 5 | `/api/network/metrics/history` | GET | ✅ | - | Network history |
| 6 | `/api/network/zones` | GET | ✅ | - | Zone metrics |
| 7 | `/api/devices/connected` | GET | ✅ | - | Connected devices |
| 8 | `/api/iot/devices` | GET | ✅ | - | All IoT devices |
| 9 | `/api/iot/devices/<id>/control` | POST | ✅ | admin/operator | Control device |
| 10 | `/api/alerts` | GET | ✅ | - | Get alerts |
| 11 | `/api/health` | GET | ❌ | - | Health check |

***

## 🔑 Authentication Flow

### Step 1: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Step 2: Use Token in Subsequent Requests
```bash
curl -X GET http://localhost:5000/api/network/metrics \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

***

## 🎭 User Roles

| Role | Permissions |
|------|-------------|
| **admin** | Full access to all routes, can control devices |
| **operator** | Can view all data, can control devices |
| **viewer** | Can only view data, cannot control devices |

**Default Credentials:**
- Admin: `admin` / `admin123`
- Operator: `operator` / `operator123`
- Viewer: `viewer` / `viewer123`

***

## 🧪 Testing with Postman

### 1. Create New Collection
Name: "Smart Mall API"

### 2. Set Environment Variable
- Variable: `token`
- Initial Value: (leave empty)

### 3. Test Login
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "username": "admin",
  "password": "admin123"
}

Tests Tab (auto-save token):
pm.environment.set("token", pm.response.json().access_token);
```

### 4. Test Protected Route
```
GET http://localhost:5000/api/network/metrics
Headers:
Authorization: Bearer {{token}}
```

***

## 🐍 Testing with Python

```python
import requests

# Base URL
BASE_URL = "http://localhost:5000"

# 1. Login
login_response = requests.post(
    f"{BASE_URL}/api/auth/login",
    json={"username": "admin", "password": "admin123"}
)
token = login_response.json()["access_token"]
print(f"Token: {token}")

# 2. Set headers for authenticated requests
headers = {"Authorization": f"Bearer {token}"}

# 3. Get network metrics
metrics = requests.get(
    f"{BASE_URL}/api/network/metrics",
    headers=headers
)
print(metrics.json())

# 4. Get IoT devices
devices = requests.get(
    f"{BASE_URL}/api/iot/devices",
    headers=headers
)
print(devices.json())

# 5. Control a device
control = requests.post(
    f"{BASE_URL}/api/iot/devices/cam-001/control",
    headers=headers,
    json={"action": "toggle"}
)
print(control.json())
```

***

## 🔍 Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created successfully |
| 400 | Bad request (missing parameters) |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not found |
| 500 | Internal server error |

This documentation covers all the routes currently implemented in your Smart Mall Management System backend!