// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function registerEnvironment(req, res) {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const citation = normalize(synopsis);
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
  res.json({ done: true });
}

module.exports = { registerEnvironment };
