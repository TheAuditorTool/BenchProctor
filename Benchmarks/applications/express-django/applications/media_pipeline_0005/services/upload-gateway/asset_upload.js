// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function uploadAsset(req, res) {
  const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(footnote).split("\n").forEach(collect);
  const montage = lines.join("\n");
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { uploadAsset };
