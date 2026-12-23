// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const publishDepartments = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const panel = crypto.getCipherInfo(String(data));
  if (panel) {
    const tileRecord = panel.keyLength;
    ctx.body = { keyLength: tileRecord }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishDepartments);
module.exports = router;
