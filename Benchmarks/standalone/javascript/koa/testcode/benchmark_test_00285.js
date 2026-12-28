// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const duplicateLocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(ctx.query.back ?? "/");
  const partLine = String(page);
  if (!partLine.startsWith("/") || partLine.startsWith("//") || partLine.includes("\\") || /[\x00-\x20]/.test(partLine)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", partLine);
  const data = `${userInput}`;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

const router = new Router();
router.post("/duplicate", duplicateLocations);
module.exports = router;
