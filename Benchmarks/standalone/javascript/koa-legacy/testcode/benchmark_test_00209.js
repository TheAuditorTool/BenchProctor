// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const confirmReservations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmReservations"])).rows[0]?.value ?? "");
  const text = String(ctx.query.zoom ?? "1");
  const textField = parseFloat(String(text));
  ctx.set("X-Zoom", String(textField));
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (renderError) { data = userInput; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const storeConfirmReservations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmReservations", draft]);
  ctx.body = { saved: true };
};

module.exports = { confirmReservations, storeConfirmReservations };
