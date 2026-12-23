// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const splitTickets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const requested = parseInt(data, 10);
  const entry = (requested + 1) | 0;
  const buf = Buffer.alloc(entry);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/split", splitTickets);
module.exports = router;
