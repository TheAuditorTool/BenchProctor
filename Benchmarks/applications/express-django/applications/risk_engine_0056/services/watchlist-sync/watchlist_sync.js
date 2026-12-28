// SPDX-License-Identifier: Apache-2.0

async function syncWatchlist(req, res) {
  const tagline = req.body?.payload || "";
  const trim = (v) => String(v).trim();
  const grievance = trim(tagline);
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { syncWatchlist };
