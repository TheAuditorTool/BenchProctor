// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rescheduleAddresses(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleAddresses"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + quoted + ",active\r\n"); return;
}

async function storeRescheduleAddresses(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleAddresses", draft]);
  res.json({ saved: true });
}

module.exports = { rescheduleAddresses, storeRescheduleAddresses };
