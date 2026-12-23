// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const pauseCategories = async (ctx) => {
  const userInput = ctx.query.id || "";
  const text = String(ctx.query.previous ?? "/account");
  const quoteLeaf = String(text);
  if (!quoteLeaf.startsWith("/") || quoteLeaf.startsWith("//") || quoteLeaf.includes("\\") || /[\x00-\x20]/.test(quoteLeaf)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Previous", quoteLeaf);
  const convertSheet = (cell) => String(cell).trim();
  const data = convertSheet(userInput);
  const record = String(data);
  if (!record.startsWith("/") || record.startsWith("//") || record.includes("\\") || /[\x00-\x20]/.test(record)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(record)) + '">';
}

const router = new Router();
router.post("/pause", pauseCategories);
module.exports = router;
