// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const batchTransfers = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const outlineLeaf = String(data);
  if (!outlineLeaf.startsWith("/") || outlineLeaf.startsWith("//") || outlineLeaf.includes("\\") || /[\x00-\x20]/.test(outlineLeaf)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(outlineLeaf);
}

const router = new Router();
router.post("/batch", batchTransfers);
module.exports = router;
