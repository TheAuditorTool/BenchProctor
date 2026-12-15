// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const resumeVisits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeVisits"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

const storeResumeVisits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeVisits", draft]);
  ctx.body = { saved: true };
};

module.exports = { resumeVisits, storeResumeVisits };
