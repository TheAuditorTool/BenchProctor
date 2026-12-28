// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const resumeBadges = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const captionItem = String(userInput);
  let data;
  switch (captionItem.startsWith('{') ? 'json' : 'text') {
    case 'json': data = captionItem.normalize('NFC'); break;
    default: data = captionItem; break;
  }
  const entryColumn = String(data);
  if (!entryColumn.startsWith("/") || entryColumn.startsWith("//") || entryColumn.includes("\\") || /[\x00-\x20]/.test(entryColumn)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("Location", String(entryColumn));
  ctx.status = 302;
}

const router = new Router();
router.post("/resume", resumeBadges);
module.exports = router;
