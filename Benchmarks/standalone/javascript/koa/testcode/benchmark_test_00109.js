// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const mergeDevices = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const adaptEntry = (element) => String(element).trim();
  const data = adaptEntry(userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/merge/:id", mergeDevices);
module.exports = router;
