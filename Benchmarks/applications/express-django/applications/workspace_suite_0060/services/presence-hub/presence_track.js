// SPDX-License-Identifier: Apache-2.0

async function trackPresence(req, res) {
  const remark = req.body.field || "";
  const parts = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const headline = parts.join(',');
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: headline})});
  res.json({ done: true });
}

module.exports = { trackPresence };
