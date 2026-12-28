// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const scheduleCoupons = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const chunk = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = chunk;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const offsets = new Uint32Array(recordCount * 16);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/coupons/schedule", scheduleCoupons);
module.exports = router;
