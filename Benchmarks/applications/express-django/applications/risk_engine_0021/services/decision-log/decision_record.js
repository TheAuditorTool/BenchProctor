// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function recordDecision(req, res) {
  const quotation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(quotation);
  await fetch("http://rules-service:8000/evaluate_rule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ done: true });
}

module.exports = { recordDecision };
