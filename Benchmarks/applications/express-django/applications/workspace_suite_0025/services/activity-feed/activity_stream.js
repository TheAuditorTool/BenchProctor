// SPDX-License-Identifier: Apache-2.0

async function streamActivity(req, res) {
  const excerpt = req.body || "";
  const parts = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const summary = parts.join(',');
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
  res.json({ done: true });
}

module.exports = { streamActivity };
