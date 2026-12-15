// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rateFacilities = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

const router = new Router();
router.post("/rate", rateFacilities);
module.exports = router;
