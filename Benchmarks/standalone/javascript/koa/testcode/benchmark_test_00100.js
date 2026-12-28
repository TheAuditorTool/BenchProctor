// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const scheduleDrivers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(ctx.query.workspace ?? "");
  if (excerpt) {
    const excerptColumn = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const part = String(excerpt).trim();
    if (!/^[0-9]+$/.test(part) || Number(part) >= excerptColumn.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const piece = String(excerptColumn[Number(part)]);
    ctx.set("X-Workspace", piece);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { scheduleDrivers };
