// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const submitLeases = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const presentBatch = (notice) => String(notice).trim();
  const data = presentBatch(userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit/:id", submitLeases);
module.exports = router;
