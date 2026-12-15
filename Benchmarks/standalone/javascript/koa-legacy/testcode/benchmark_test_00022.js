// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const pinBranches = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/pin", pinBranches);
module.exports = router;
