// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function applyMacro(req, res) {
  const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(transcript);
  await fetch("http://attachment-store:8000/store_attachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { applyMacro };
