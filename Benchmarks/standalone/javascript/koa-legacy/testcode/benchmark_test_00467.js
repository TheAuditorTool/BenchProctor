// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const suspendOrders = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(ctx.query.back ?? "/");
  const chunkRow = String(block);
  if (!chunkRow.startsWith("/") || chunkRow.startsWith("//") || chunkRow.includes("\\") || /[\x00-\x20]/.test(chunkRow)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", chunkRow);
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

const router = new Router();
router.post("/suspend", suspendOrders);
module.exports = router;
