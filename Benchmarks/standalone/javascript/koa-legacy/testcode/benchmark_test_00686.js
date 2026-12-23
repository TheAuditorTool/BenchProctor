// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateLots = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: table.byteLength }; return;
}

const router = new Router();
router.post("/update", updateLots);
module.exports = router;
