// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const reconcileCarriers = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = userInput;
  const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/carriers/reconcile", reconcileCarriers);
module.exports = router;
