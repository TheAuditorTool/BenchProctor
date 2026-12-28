// SPDX-License-Identifier: Apache-2.0

async function recordDecision(req, res) {
  const headline = req.headers.referer || "";
  const verdict = decodeURIComponent(headline);
  await fetch("http://screening-service:8000/run_screening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { recordDecision };
