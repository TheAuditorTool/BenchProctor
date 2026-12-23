// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const summarizeDiscounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeDiscounts"])).rows[0]?.value ?? "");
  const clause = userInput;
  const data = (clause && clause.length > 0) ? clause : 'default';
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const itemUnit = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(itemUnit + ",active\n");
  ctx.body = { ack: true };
}

const storeSummarizeDiscounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeDiscounts", draft]);
  ctx.body = { saved: true };
};

module.exports = { summarizeDiscounts, storeSummarizeDiscounts };
