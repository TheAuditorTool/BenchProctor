// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const submitForecasts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitForecasts);
module.exports = router;
