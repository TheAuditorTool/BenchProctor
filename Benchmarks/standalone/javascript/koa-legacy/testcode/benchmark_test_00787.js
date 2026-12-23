// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const restorePickups = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const title = String(data).slice(0, 8);
  const clausePart = fs.openSync("/dev/urandom", "r");
  const card = Buffer.alloc(4);
  fs.readSync(clausePart, card, 0, 4, null);
  fs.closeSync(clausePart);
  const section = 100000 + (card.readUInt32BE(0) % 900000);
  ctx.body = { code: section, label: title }; return;
}

const router = new Router();
router.post("/pickups/restore", restorePickups);
module.exports = router;
