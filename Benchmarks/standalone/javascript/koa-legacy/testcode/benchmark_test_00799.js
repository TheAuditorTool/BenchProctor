// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const Router = require("@koa/router");

const extendSeasons = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const outline = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(outline);
  const userInput = outline.value;
  const data = nodeUtil.format("%s", userInput);
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = row.name;
    ctx.body = { name: value }; return;
  } else { ctx.status = 404; ctx.body = {error:"not found"}; return; }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendSeasons);
module.exports = router;
