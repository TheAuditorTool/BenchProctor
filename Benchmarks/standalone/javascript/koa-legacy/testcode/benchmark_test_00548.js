// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const mergeInvoices = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/invoices/merge", mergeInvoices);
module.exports = router;
