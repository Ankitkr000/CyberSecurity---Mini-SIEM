# 🛡️ Mini SIEM - Security Information & Event Management System

[![Security](https://img.shields.io/badge/Security-SIEM-red.svg)](https://github.com/ankit/mini-siem)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A **production-ready mini SIEM system** built to demonstrate cybersecurity monitoring capabilities, threat detection, and security event analysis. This project simulates enterprise-grade Security Operations Center (SOC) functionality with real-time security event processing and visualization.

## 🎯 **Project Overview**

This Mini SIEM system showcases core cybersecurity principles by implementing:
- **Threat Detection & Analysis**: Simulates 8 different attack vectors
- **Security Event Management**: Real-time log generation and processing  
- **Risk Assessment**: Automated severity classification and scoring
- **Security Dashboard**: SOC analyst-style visualization interface
- **API-driven Architecture**: RESTful security data services

**Target Audience**: Cybersecurity professionals, SOC analysts, security engineers, and hiring managers evaluating cybersecurity technical skills.

---

## 🔬 **Cybersecurity Concepts Demonstrated**

### **Threat Intelligence & Detection**
| Attack Vector | Description | Risk Level | MITRE ATT&CK Mapping |
|---------------|-------------|------------|---------------------|
| `failed_login` | Authentication failure events | Low-Medium | T1110 - Brute Force |
| `bruteforce_attempt` | Multiple failed login attempts | High | T1110.001 - Password Guessing |
| `port_scan_detected` | Network reconnaissance activity | Medium | T1046 - Network Service Scanning |
| `malware_alert` | Malicious software detection | Critical | T1059 - Command and Scripting |
| `suspicious_upload` | Data exfiltration attempts | High | T1041 - Exfiltration Over C2 |
| `config_change` | System configuration modifications | Medium | T1562 - Impair Defenses |
| `ddos_suspected` | Distributed denial of service | Critical | T1498 - Network DoS |
| `successful_login` | Valid authentication events | Low | T1078 - Valid Accounts |

### **Security Event Lifecycle**
```
Event Generation → Risk Scoring → Severity Classification → Dashboard Visualization → Analyst Review
```

---

## 🏗️ **System Architecture**

```
┌─────────────────┐    HTTP/REST API    ┌──────────────────┐
│   React Client  │ ◄─────────────────► │   Express Server │
│   (Frontend)    │                     │    (Backend)     │
└─────────────────┘                     └──────────────────┘
        │                                        │
        │                                        │
   ┌────▼────┐                              ┌────▼────┐
   │Dashboard│                              │Log Engine│
   │Analytics│                              │Generator │
   └─────────┘                              └─────────┘
```

### **Technology Stack**

**Backend Security Layer**
- **Runtime**: Node.js v18+ (Server-side JavaScript)
- **Framework**: Express.js (REST API framework)
- **Security**: CORS enabled for secure cross-origin requests
- **Architecture**: RESTful API with security event simulation

**Frontend Security Dashboard**
- **Framework**: React 18+ (Component-based UI)
- **Build Tool**: Vite (Fast development & production builds)
- **HTTP Client**: Axios (Secure API communications)
- **Visualization**: Recharts (Security metrics & charts)
- **Routing**: React Router DOM (SPA navigation)

---

## 📂 **Project Structure**

```
mini-siem/
├── README.md                  # Comprehensive project documentation
├── LICENSE                    # MIT License
├── backend/                   # Security Event Processing Layer
│   ├── server.js             # Main application server
│   ├── package.json          # Backend dependencies & scripts
│   └── routes/
│       └── logs.js           # Security event API endpoints
└── frontend/                 # Security Operations Dashboard
    ├── index.html            # Main application entry point
    ├── package.json          # Frontend dependencies & scripts
    ├── vite.config.js        # Build configuration
    └── src/
        ├── main.jsx          # React application bootstrap
        ├── App.jsx           # Main application component
        ├── styles.css        # Security dashboard styling
        └── components/
            ├── Dashboard.jsx  # Security metrics & charts
            └── LogTable.jsx   # Security event log viewer
```

---

## ⚡ **Quick Start Guide**

### **Prerequisites**
- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v8.0.0 or higher (comes with Node.js)
- **Git**: For cloning the repository
- **Modern Browser**: Chrome, Firefox, Safari, or Edge

### **Installation Steps**

#### **1. Clone the Repository**
```bash
git clone https://github.com/your-username/mini-siem.git
cd mini-siem
```

#### **2. Backend Setup (Security Event Engine)**
```bash
# Navigate to backend directory
cd backend

# Install security dependencies
npm install

# Start the security event server
npm start
```

**Backend Services:**
- 🟢 **Server**: http://localhost:5000
- 🔗 **API Endpoint**: http://localhost:5000/api/logs
- 🧪 **Test URL**: http://localhost:5000/api/logs?count=100

#### **3. Frontend Setup (Security Dashboard)**
```bash
# Open new terminal and navigate to frontend
cd frontend

# Install dashboard dependencies  
npm install

# Start the security dashboard
npm run dev
```

**Frontend Access:**
- 🖥️ **Dashboard**: http://localhost:5173
- ⚡ **Hot Reload**: Enabled for development

#### **4. Verify Installation**
1. **Backend Health Check**: Visit `http://localhost:5000/api/logs?count=10`
2. **Frontend Dashboard**: Visit `http://localhost:5173`
3. **Data Flow Test**: Click "Refresh" button to verify API connectivity

---

## 🔧 **API Documentation**

### **Security Events API**

#### **Endpoint**: `GET /api/logs`

**Description**: Retrieves simulated security events with randomized threat data

**Query Parameters**:
| Parameter | Type | Default | Range | Description |
|-----------|------|---------|-------|-------------|
| `count` | integer | 50 | 5-500 | Number of security events to generate |

**Request Example**:
```bash
curl "http://localhost:5000/api/logs?count=25"
```

**Response Schema**:
```json
{
  "ok": boolean,
  "logs": [
    {
      "id": integer,
      "timestamp": "ISO 8601 string",
      "source_ip": "IPv4 address",
      "dest_ip": "IPv4 address", 
      "event": "threat_type",
      "severity": "low|medium|high|critical",
      "message": "human-readable description",
      "score": integer (1-100)
    }
  ]
}
```

**Sample Response**:
```json
{
  "ok": true,
  "logs": [
    {
      "id": 1,
      "timestamp": "2025-11-22T14:30:15.123Z",
      "source_ip": "203.112.45.12",
      "dest_ip": "192.168.1.10",
      "event": "bruteforce_attempt",
      "severity": "high",
      "message": "bruteforce_attempt detected from 203.112.45.12",
      "score": 87
    },
    {
      "id": 2,
      "timestamp": "2025-11-22T14:29:43.456Z",
      "source_ip": "10.0.0.5",
      "dest_ip": "172.16.0.7",
      "event": "port_scan_detected", 
      "severity": "medium",
      "message": "port_scan_detected detected from 45.77.32.1",
      "score": 65
    }
  ]
}
```

🛡️ Security Events Simulated
Event Type	Meaning
failed_login	Wrong credentials attempt
bruteforce_attempt	Multiple login attempts
port_scan_detected	Host scanning
malware_alert	Malware behavior detected
suspicious_upload	Possible exfiltration
config_change	System configuration modified
ddos_suspected	Denial-of-service behavior
successful_login	Successful login entry

🏁 Future Enhancements (optional)

Add MongoDB log storage

Add filtering (severity, event, IP)

Add live WebSocket streaming

Add chart visualizations

Add rule engine (e.g., "5 failed logins → alert")

Add authentication & RBAC
