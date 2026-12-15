// SPDX-License-Identifier: Apache-2.0

async function syncWatchlist(req, res) {
  const heading = req.body.payload || "";
  const grievance = `${heading}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { syncWatchlist };
