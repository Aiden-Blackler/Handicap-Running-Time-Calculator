/*******************************
 * DEPLOY-READY VITE REACT APP
 * Handicap Running Calculator
 *******************************/

/***************
 * FILE: package.json
 ***************/
{
  "name": "handicap-running-calculator",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.0.0"
  }
}

/***************
 * FILE: index.html
 ***************/
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Handicap Running Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

/***************
 * FILE: src/main.jsx
 ***************/
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/***************
 * FILE: src/App.jsx
 ***************/
import React, { useState } from "react";

export default function App() {
  const [distance, setDistance] = useState("5km");
  const [sex, setSex] = useState("male");
  const [weight, setWeight] = useState(70);
  const [disadvantage, setDisadvantage] = useState(false);
  const [time, setTime] = useState(25);

  const baselineWeight = sex === "male" ? 70 : 60;

  const G = sex === "female" ? 0.9 : 1.0;
  const W = 1 - 0.0025 * (weight - baselineWeight);
  const d = disadvantage ? 0.95 : 1.0;

  const rawMultiplier = G * W * d;
  const finalMultiplier = Math.max(rawMultiplier, 0.88);
  const handicapTime = time * finalMultiplier;

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "white", padding: 24, borderRadius: 20, maxWidth: 520, width: "100%", fontFamily: "sans-serif" }}>
        <h1>Running Handicap Calculator</h1>

        <label>Distance</label>
        <select value={distance} onChange={(e) => setDistance(e.target.value)}>
          <option>5km</option>
          <option>10km</option>
          <option>Half Marathon</option>
          <option>Marathon</option>
        </select>

        <label>Time (mins)</label>
        <input type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} />

        <label>Gender</label>
        <select value={sex} onChange={(e) => setSex(e.target.value)}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <label>Weight (kg)</label>
        <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />

        <label>
          <input
            type="checkbox"
            checked={disadvantage}
            onChange={(e) => setDisadvantage(e.target.checked)}
          />
          Disadvantage (e.g. asthma)
        </label>

        <hr />

        <p>Gender factor: {G.toFixed(2)}</p>
        <p>Weight factor: {W.toFixed(2)}</p>
        <p>Disadvantage factor: {d.toFixed(2)}</p>
        <p>Multiplier: {finalMultiplier.toFixed(2)}</p>

        <h2>Handicap Time: {handicapTime.toFixed(2)} mins</h2>

        <small>Cap: max 12% advantage (0.88 multiplier floor)</small>
      </div>
    </div>
  );
}

/***************
 * FILE: src/styles.css
 ***************/
body {
  margin: 0;
}
input, select {
  width: 100%;
  padding: 8px;
  margin: 6px 0 12px;
}
label {
  font-weight: bold;
  display: block;
  margin-top: 10px;
}
hr {
  margin: 16px 0;
}
