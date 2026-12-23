// SPDX-License-Identifier: Apache-2.0

async function triageAlert(req, res) {
  const memo = req.query.id || "";
  const verdict = String(memo).split(/[ \t]+/).join(" ");
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://watchlist-sync:8000/sync_watchlist", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { triageAlert };
