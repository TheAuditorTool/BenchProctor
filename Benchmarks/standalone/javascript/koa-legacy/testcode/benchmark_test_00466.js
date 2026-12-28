// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const listPartners = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const [data] = String(userInput).split(',');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

const router = new Router();
router.post("/list", listPartners);
module.exports = router;
