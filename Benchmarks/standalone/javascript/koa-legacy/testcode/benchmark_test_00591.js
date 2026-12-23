// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const lockPayouts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const heading = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = heading.value;
  const postingTile = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = postingTile;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const table = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: table.byteLength }; return;
}

const router = new Router();
router.post("/lock", lockPayouts);
module.exports = router;
