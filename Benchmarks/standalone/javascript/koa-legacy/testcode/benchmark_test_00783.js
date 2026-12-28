// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const planShifts = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const element = userInput;
  const data = (element && element.length > 0) ? element : 'default';
  const portionTile = fs.openSync("/dev/urandom", "r");
  const detail = Buffer.alloc(12);
  fs.readSync(portionTile, detail, 0, 12, null);
  fs.closeSync(portionTile);
  const token = detail.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/plan", planShifts);
module.exports = router;
