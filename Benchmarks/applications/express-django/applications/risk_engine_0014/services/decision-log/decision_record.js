// SPDX-License-Identifier: Apache-2.0

async function recordDecision(req, res) {
  const summary = req.body.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(summary);
  await fetch("http://rules-service:8000/evaluate_rule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { recordDecision };
