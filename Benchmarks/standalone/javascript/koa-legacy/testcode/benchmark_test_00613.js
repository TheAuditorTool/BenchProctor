// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

const listClaims = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const entryColumn = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entryColumn);
  const userInput = entryColumn.value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const record = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const entry = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(entry) || Number(entry) >= record.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const outline = String(record[Number(entry)]);
    ctx.set("X-Gallery", outline);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { listClaims };
