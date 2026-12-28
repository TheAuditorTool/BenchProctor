// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const publishCredits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(ctx.query.timezone ?? "UTC");
  const blockStrip = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(posting);
  if (!blockStrip.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const headingColumn = blockStrip.data;
  ctx.set("X-Timezone", headingColumn);
  const data = Buffer.from(userInput, "hex").toString();
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishCredits);
module.exports = router;
