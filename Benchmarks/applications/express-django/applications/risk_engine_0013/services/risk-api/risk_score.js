// SPDX-License-Identifier: Apache-2.0

async function scoreRisk(req, res) {
  const headline = req.headers.referer || "";
  const [verdict] = String(headline).split(',');
  await fetch("http://model-scorer:8000/apply_model", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { scoreRisk };
