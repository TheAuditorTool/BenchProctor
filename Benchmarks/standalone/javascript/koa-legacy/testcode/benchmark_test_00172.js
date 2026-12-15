// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const createPartners = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const table = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: table.byteLength }; return;
}

const router = new Router();
router.post("/partners/create", createPartners);
module.exports = router;
