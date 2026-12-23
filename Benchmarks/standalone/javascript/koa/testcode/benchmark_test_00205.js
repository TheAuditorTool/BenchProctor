// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const settleLocations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(note))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", note);
  const paragraphGroup = [];
  paragraphGroup.push(String(userInput));
  const data = paragraphGroup.join("");
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/locations/settle/:id", settleLocations);
module.exports = router;
