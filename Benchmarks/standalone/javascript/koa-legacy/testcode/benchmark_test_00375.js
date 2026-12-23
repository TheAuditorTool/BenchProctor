// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const Router = require("@koa/router");

const resumeInvoices = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const topic = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(topic);
  const userInput = topic.value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const columnEntry = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const record = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(record) || Number(record) >= columnEntry.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const entry = String(columnEntry[Number(record)]);
    ctx.set("X-Gallery", entry);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/resume", resumeInvoices);
module.exports = router;
