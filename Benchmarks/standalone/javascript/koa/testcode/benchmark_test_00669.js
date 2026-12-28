// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const Router = require("@koa/router");

const rateArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(userInput);
  const rowGroup = [];
  let part = 0;
  while (part < panel.length) { rowGroup.push(panel.slice(part, part + 4096)); part += 4096; }
  const data = rowGroup.join('');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/rate", rateArticles);
module.exports = router;
