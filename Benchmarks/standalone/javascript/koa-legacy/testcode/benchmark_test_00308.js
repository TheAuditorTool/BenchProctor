// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const transferProposals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const notice = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!notice) { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  const subjectStack = notice[1];
  ctx.body = { domain: subjectStack }; return;
}

const router = new Router();
router.post("/proposals/transfer", transferProposals);
module.exports = router;
