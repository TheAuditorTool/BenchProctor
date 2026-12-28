// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const summarizeBatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeBatches"])).rows[0]?.value ?? "");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const storeSummarizeBatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeBatches", draft]);
  ctx.body = { saved: true };
};

module.exports = { summarizeBatches, storeSummarizeBatches };
