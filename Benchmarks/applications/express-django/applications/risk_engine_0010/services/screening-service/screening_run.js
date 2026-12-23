// SPDX-License-Identifier: Apache-2.0

async function runScreening(req, res) {
  const passage = req.body || "";
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: passage})});
  res.json({ done: true });
}

module.exports = { runScreening };
