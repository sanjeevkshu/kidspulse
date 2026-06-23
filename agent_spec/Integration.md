# Agent Specification: Integration

## 1. Remote Synchronization Protocols
To integrate with robust database structures in future releases (e.g., Firestore or Cloud Spanner), the system provides seamless serializable JSON profiles:

```json
{
  "name": "Maya Chen",
  "age": 6,
  "avatar": "⚙️",
  "score": 120,
  "completedScenarios": ["sc_sun_shadow"],
  "iqMeters": {
    "spatial": 65,
    "mechanical": 80,
    "sensory": 40,
    "resourceful": 55,
    "botanical": 70
  }
}
```

## 2. API Proxy Contract
When extending services to access AI-based assessment models or remote spatial calculation servers:
- API credentials must be secured behind Server-Side backend route proxies.
- No direct browser-initiated foreign token injection.
- Endpoints must reside on `/api/*` and bind on internal port `3000`.
