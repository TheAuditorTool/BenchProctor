// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const mergeLoans = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeLoans"])).rows[0]?.value ?? "");
  const piece = String(userInput);
  const slotLine = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (slotLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = slotLine.payload;
  const headingStrip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(headingStrip));
  ctx.body = { ack: true };
}

const storeMergeLoans = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeLoans", draft]);
  ctx.body = { saved: true };
};

module.exports = { mergeLoans, storeMergeLoans };
