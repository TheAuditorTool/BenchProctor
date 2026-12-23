// SPDX-License-Identifier: Apache-2.0

async function evaluateRule(req, res) {
  const subtitle = req.params.id || "";
  const _input = String(subtitle);
  let grievance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': grievance = _input.normalize('NFC'); break;
    default: grievance = _input; break;
  }
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { evaluateRule };
