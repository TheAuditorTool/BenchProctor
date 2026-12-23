// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const reconcileCredits = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(ctx.query.channel ?? "stable");
  const detailSheet = childProcess.execFileSync("echo", [page]).toString().trim();
  ctx.set("X-Channel", detailSheet);
  const data = Buffer.from(userInput, "base64").toString();
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reconcile", reconcileCredits);
module.exports = router;
