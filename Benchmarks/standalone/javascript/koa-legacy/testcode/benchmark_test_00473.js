// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const pinUnits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinUnits"])).rows[0]?.value ?? "");
  const remark = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = remark.value;
  const fieldPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(fieldPart);
  ctx.body = { ack: true };
}

const storePinUnits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinUnits", draft]);
  ctx.body = { saved: true };
};

module.exports = { pinUnits, storePinUnits };
