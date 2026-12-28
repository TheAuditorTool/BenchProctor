// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const resumeOrders = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", part);
  const passageStrip = String(userInput).split(',').filter((heading) => heading.length > 0);
  const data = passageStrip.join(' ');
  const posting = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!posting.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const title = posting.data;
  childProcess.exec("echo " + title, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/resume", resumeOrders);
module.exports = router;
