// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportConfig(req, res) {
  const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(headline), receivedAt: Date.now() };
  const { value: ledger } = received;
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  await fetch(String(remittance), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { exportConfig };
