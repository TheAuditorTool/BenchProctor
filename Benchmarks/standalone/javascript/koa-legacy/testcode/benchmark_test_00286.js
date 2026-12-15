// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const joi = require("joi");
const Router = require("@koa/router");

const listReturns = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/returns/list", listReturns);
module.exports = router;
