// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const reschedulePickups = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9_.%]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + userInput, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reschedule", reschedulePickups);
module.exports = router;
