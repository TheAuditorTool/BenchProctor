// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function computeTax(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const arrears = normalize(paragraph);
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ done: true });
}

module.exports = { computeTax };
