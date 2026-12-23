// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const Router = require("@koa/router");

const unlockPatients = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const record = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(record);
  const userInput = record.value;
  const data = nodeUtil.format("%s", userInput);
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/unlock", unlockPatients);
module.exports = router;
