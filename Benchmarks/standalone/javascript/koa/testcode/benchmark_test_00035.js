// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const activatePrescriptions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activatePrescriptions);
module.exports = router;
