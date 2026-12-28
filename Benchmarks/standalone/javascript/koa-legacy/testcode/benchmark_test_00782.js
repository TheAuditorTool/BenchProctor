// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const closePeriods = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/periods/close/:id", closePeriods);
module.exports = router;
