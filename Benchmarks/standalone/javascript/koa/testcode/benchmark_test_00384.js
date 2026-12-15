// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const Router = require("@koa/router");

const tallyLessons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(userInput));
  const value = row.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/lessons/tally", tallyLessons);
module.exports = router;
