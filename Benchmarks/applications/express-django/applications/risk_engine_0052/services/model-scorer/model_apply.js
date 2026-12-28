// SPDX-License-Identifier: Apache-2.0

async function applyModel(req, res) {
  const memo = req.headers.accept || "";
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const verdict = tokens.join(' ');
  await fetch("http://case-service:8000/open_case", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { applyModel };
