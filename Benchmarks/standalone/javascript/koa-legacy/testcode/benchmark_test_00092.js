// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const notifyKits = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const segment = [];
  segment.push(String(userInput));
  const data = segment.join("");
  const sheetColumn = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => sheetColumn[Math.floor(Math.random() * sheetColumn.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/kits/notify", notifyKits);
module.exports = router;
