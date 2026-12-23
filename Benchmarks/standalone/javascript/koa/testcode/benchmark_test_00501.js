// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const detailTransfers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = [];
  fragment.push(String(userInput));
  const data = fragment.join("");
  const recordCount = parseInt(String(data), 10);
  const excerptColumn = Math.imul(recordCount, 16) >>> 0;
  if (excerptColumn !== recordCount * 16) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(excerptColumn);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/transfers/detail", detailTransfers);
module.exports = router;
