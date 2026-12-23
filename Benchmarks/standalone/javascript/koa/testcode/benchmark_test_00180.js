// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const Router = require("@koa/router");

const archiveShifts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/archive", archiveShifts);
module.exports = router;
