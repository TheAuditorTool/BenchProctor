// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const trackAppointments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle({ client: new Database(":memory:") });
  const name = (await _drizzle.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  ctx.body = { name }; return;
}

const router = new Router();
router.post("/track", trackAppointments);
module.exports = router;
