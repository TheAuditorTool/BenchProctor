// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const finalizeLoans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const slot = crypto.getCipherInfo(String(data));
  if (!slot) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const rowGroup = slot.keyLength;
  ctx.body = { keyLength: rowGroup }; return;
}

const router = new Router();
router.post("/loans/finalize", finalizeLoans);
module.exports = router;
