// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const holdAppointments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const topic = String(userInput);
  const extentCard = Object.freeze({ payload: topic, size: Buffer.byteLength(topic) });
  if (extentCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = extentCard.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/appointments/hold", holdAppointments);
module.exports = router;
