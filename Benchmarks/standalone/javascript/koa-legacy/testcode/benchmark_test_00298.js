// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const batchTours = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchTours"])).rows[0]?.value ?? "");
  const record = String(userInput);
  const sectionRow = Object.freeze({ payload: record, size: Buffer.byteLength(record) });
  if (sectionRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sectionRow.payload;
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const storeBatchTours = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchTours", draft]);
  ctx.body = { saved: true };
};

module.exports = { batchTours, storeBatchTours };
