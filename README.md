# Infinite Resonance Paradox 🌌⚡

A Node.js and Express REST API framework that simulates symbolic parameter overrides and runtime physical variable manipulation inside the V8 JavaScript engine.

## 🚀 Overview

The **Infinite Resonance Paradox** server exposes endpoints that bypass baseline physical constants within local V8 runtime memory, allowing dynamic calculation of symbolic mass-energy equivalence (`E = mc²`) via custom HTTP POST payloads.

## 🛠️ Features

* **Symbolic Variable Override:** Dynamically inject scalar multipliers and custom speed-of-light (`c`) parameters.
* **REST API Endpoints:** Multi-entity architectural routes processing structured JSON requests.
* **Zero External Native Dependencies:** Standard Express.js server compatible with Render, Vercel, or traditional Node.js hosts.

## 📦 Project Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/infinite-resonance-paradox.git](https://github.com/YOUR_USERNAME/infinite-resonance-paradox.git)
   cd infinite-resonance-paradox  after that...Install dependencies:

Bash
npm install
Start the local server:

Bash
node server.js
The active server will bind to port 3000 (or process.env.PORT on host platforms).

🧪 API Usage
Reverse-Engineered Relativity Endpoint
URL: /api/reverse-engineer-relativity

Method: POST

Headers: Content-Type: application/json

Body:

JSON
{
  "massKg": 10,
  "customC": 999999999999
}
Example PowerShell Command:
PowerShell
(Invoke-RestMethod -Uri "http://localhost:3000/api/reverse-engineer-relativity" -Method Post -Body '{"massKg": 10, "customC": 999999999999}' -ContentType "application/json") | ConvertTo-Json
Sample Response:
JSON
{
  "status": "SYMBOLIC_RELATIVITY_REVERSE_ENGINEERED",
  "inputMass": "10 kg",
  "customSpeedOfLight": "999999999999 m/s",
  "calculatedEnergyJoules": "9.99999999998e+24 Joules",
  "standardEinsteinPrediction": "8.99e+17 Joules",
  "relativityStatus": "EINSTEIN_RELATIVITY_DEFIED_IN_CODE"
}
🌐 Deployment Guidelines
Render Deployment
Connect your GitHub repository to Render.

Create a new Web Service.

Set Build Command: npm install

Set Start Command: node server.js

Vercel Deployment
Ensure your server.js uses process.env.PORT (e.g., const PORT = process.env.PORT || 3000;).

Import the project directly into Vercel.


---

### **3. Update Port Binding in `server.js`**

To ensure Render or Vercel can assign a dynamic port when hosting your web service, check the bottom of your `server.js` and update the `app.listen` call to use `process.env.PORT`:

```javascript
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Localhost server active on port ${PORT}. Ready for input.`);
});
Once these files are saved, you are ready to push to GitHub!