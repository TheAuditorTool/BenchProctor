// SPDX-License-Identifier: Apache-2.0

const reopenClinics = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(ctx.query.folder ?? "");
  if (detail) {
    const paragraphSlip = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const paragraph = String(detail).trim();
    if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= paragraphSlip.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const quote = String(paragraphSlip[Number(paragraph)]);
    ctx.set("X-Folder", quote);
  }
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const draftPanel = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const slotRow = String(data).trim();
  if (!/^[0-9]+$/.test(slotRow) || Number(slotRow) >= draftPanel.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const phraseUnit = String(draftPanel[Number(slotRow)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(phraseUnit)]);
  ctx.body = { cleared: true }; return;
}

module.exports = reopenClinics;
