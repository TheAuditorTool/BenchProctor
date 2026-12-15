// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const cancelMenus = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelMenus"])).rows[0]?.value ?? "");
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const storeCancelMenus = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelMenus", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelMenus, storeCancelMenus };
