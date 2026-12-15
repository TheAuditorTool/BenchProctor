// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const joi = require("joi");
const Router = require("@koa/router");

const reconcileAssets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/reconcile", reconcileAssets);
module.exports = router;
