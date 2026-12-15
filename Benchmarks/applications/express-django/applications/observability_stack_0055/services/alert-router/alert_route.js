// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function routeAlert(req, res) {
  const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const gauge = normalize(notice);
  await fetch("http://log-shipper:8000/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ done: true });
}

module.exports = { routeAlert };
