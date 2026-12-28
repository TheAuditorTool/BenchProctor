// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const trackAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(ctx.query.workspace ?? "");
  if (section) {
    const excerptTile = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const piece = String(section).trim();
    if (!/^[0-9]+$/.test(piece) || Number(piece) >= excerptTile.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const sheetEntry = String(excerptTile[Number(piece)]);
    ctx.set("X-Workspace", sheetEntry);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((ctx.session && ctx.session.user) || "")])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { trackAccounts };
