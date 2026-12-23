// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const holdWarranties = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const extent = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = extent.value;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/hold", holdWarranties);
module.exports = router;
