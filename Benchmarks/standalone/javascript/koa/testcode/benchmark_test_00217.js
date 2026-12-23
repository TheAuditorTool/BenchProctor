// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const rateSeasons = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rate", rateSeasons);
module.exports = router;
