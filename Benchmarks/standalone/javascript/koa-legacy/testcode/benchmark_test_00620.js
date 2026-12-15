// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const approveInvoices = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  if (wrapped !== requested + 1) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/approve", approveInvoices);
module.exports = router;
