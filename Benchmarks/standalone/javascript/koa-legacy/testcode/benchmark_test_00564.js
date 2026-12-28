// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const archivePledges = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = `${userInput}`;
  const draftUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!draftUnit.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const textRecord = draftUnit.data;
  process.stderr.write("user action: " + String(textRecord) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pledges/archive", archivePledges);
module.exports = router;
