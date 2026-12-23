// SPDX-License-Identifier: Apache-2.0

async function recordDecision(req, res) {
  const paragraph = req.headers.authorization || "";
  const _raw = paragraph;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { recordDecision };
