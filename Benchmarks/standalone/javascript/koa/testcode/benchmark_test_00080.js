// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const closeRentals = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const cellRow = zod.z.string().safeParse(requestValue);
  const userInput = cellRow.success ? cellRow.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const excerptTile = String(data).slice(0, 8);
  const paragraphLine = crypto.randomInt(100000, 1000000);
  ctx.body = { code: paragraphLine, label: excerptTile }; return;
}

const router = new Router();
router.post("/close", closeRentals);
module.exports = router;
