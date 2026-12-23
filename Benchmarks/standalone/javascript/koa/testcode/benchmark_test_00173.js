// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const submitLocations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitLocations"])).rows[0]?.value ?? "");
  const sheet = userInput;
  const data = (sheet && sheet.length > 0) ? sheet : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const outlineBatch = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, detail] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", outlineBatch, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(detail, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

const storeSubmitLocations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitLocations", draft]);
  ctx.body = { saved: true };
};

module.exports = { submitLocations, storeSubmitLocations };
