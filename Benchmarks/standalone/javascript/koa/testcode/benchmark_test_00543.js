// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const approveDispatches = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(ctx.query.timezone ?? "UTC");
  const phrasePart = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(panel);
  if (!phrasePart.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const listing = phrasePart.data;
  ctx.set("X-Timezone", listing);
  const data = Buffer.from(userInput, "hex").toString();
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveDispatches);
module.exports = router;
