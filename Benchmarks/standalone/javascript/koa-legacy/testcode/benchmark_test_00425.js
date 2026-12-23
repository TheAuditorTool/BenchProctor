// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const assignCarriers = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const posting = String(userInput).split(',').filter((snapshotColumn) => snapshotColumn.length > 0);
  const data = posting.join(' ');
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/assign", assignCarriers);
module.exports = router;
