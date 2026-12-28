// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const rateCarriers = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "base64").toString();
  const column = String(ctx.query.owner ?? "none");
  const { DataSource } = require("typeorm");
  const stripEntry = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await stripEntry.initialize();
  const caption = await stripEntry.query("SELECT * FROM users WHERE id = ?", [column]);
  ctx.set("X-Owner", Object.keys(caption ?? {}).length > 0 ? "listed" : "new");
  await stripEntry.query("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rate", rateCarriers);
module.exports = router;
