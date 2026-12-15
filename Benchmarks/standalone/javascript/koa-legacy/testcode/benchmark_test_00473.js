// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const settleCarriers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: table.byteLength }; return;
}

const router = new Router();
router.post("/carriers/settle", settleCarriers);
module.exports = router;
