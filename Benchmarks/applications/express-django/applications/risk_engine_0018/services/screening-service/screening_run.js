// SPDX-License-Identifier: Apache-2.0

async function runScreening(req, res) {
  const remark = req.body || "";
  const text = String(remark);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance = collected.join('');
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { runScreening };
