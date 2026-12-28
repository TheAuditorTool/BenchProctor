// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const closePrescriptions = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/prescriptions/close", closePrescriptions);
module.exports = router;
