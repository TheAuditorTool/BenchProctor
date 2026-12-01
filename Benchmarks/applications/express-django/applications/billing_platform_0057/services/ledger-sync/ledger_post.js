// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function postLedgerEntry(req, res) {
  const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _raw = caption;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { postLedgerEntry };
