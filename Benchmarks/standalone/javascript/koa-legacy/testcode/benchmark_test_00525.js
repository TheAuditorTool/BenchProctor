// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pricePayments = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  ctx.session.data = String(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", pricePayments);
module.exports = router;
