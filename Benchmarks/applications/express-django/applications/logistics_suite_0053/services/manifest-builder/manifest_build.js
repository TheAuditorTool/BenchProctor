// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function buildManifest(req, res) {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel = parts.join(',');
  await fetch("http://customs-service:8000/declare_customs", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { buildManifest };
