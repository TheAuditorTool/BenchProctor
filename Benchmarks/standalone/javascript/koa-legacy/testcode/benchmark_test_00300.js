// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const submitShipments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const noteParam = String(ctx.query.note ?? "");
  if (noteParam) {
    const content = noteParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + content + "</p>"; return;
  }
  const [data] = String(userInput).split(',');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/submit", submitShipments);
module.exports = router;
