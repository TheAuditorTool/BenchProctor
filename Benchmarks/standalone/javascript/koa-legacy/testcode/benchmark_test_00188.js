// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const pinDrivers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(userInput);
  let data;
  switch (tile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = tile.normalize('NFC'); break;
    default: data = tile; break;
  }
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

const router = new Router();
router.post("/drivers/pin", pinDrivers);
module.exports = router;
