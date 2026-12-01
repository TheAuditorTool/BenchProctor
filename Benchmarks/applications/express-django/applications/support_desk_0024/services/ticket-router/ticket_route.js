// SPDX-License-Identifier: Apache-2.0

async function routeTicket(req, res) {
  const summary = req.query.id || "";
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://attachment-store:8000/store_attachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: summary})});
  res.json({ done: true });
}

module.exports = { routeTicket };
