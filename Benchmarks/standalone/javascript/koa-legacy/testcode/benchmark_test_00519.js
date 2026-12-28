// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const splitBudgets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitBudgets"])).rows[0]?.value ?? "");
  const phraseBlock = [];
  const assembleLeaf = (fragmentStrip) => { phraseBlock.push(fragmentStrip); };
  String(userInput).split("\n").forEach(assembleLeaf);
  const data = phraseBlock.join("\n");
  const sectionPiece = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sectionPiece) + "\n");
  ctx.body = { ack: true };
}

const storeSplitBudgets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitBudgets", draft]);
  ctx.body = { saved: true };
};

module.exports = { splitBudgets, storeSplitBudgets };
