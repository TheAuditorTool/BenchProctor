// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const holdBudgets = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(ctx.query.back ?? "/");
  const itemPiece = String(phrase);
  if (!itemPiece.startsWith("/") || itemPiece.startsWith("//") || itemPiece.includes("\\") || /[\x00-\x20]/.test(itemPiece)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", itemPiece);
  const block = [];
  block.push(String(userInput));
  const data = block.join("");
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const router = new Router();
router.post("/hold", holdBudgets);
module.exports = router;
