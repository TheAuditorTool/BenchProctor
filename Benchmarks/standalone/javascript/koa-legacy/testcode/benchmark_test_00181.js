// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const trackTickets = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = userInput;
  const data = (title && title.length > 0) ? title : 'default';
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/tickets/track", trackTickets);
module.exports = router;
