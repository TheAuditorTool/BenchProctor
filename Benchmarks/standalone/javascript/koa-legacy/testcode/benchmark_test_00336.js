// SPDX-License-Identifier: Apache-2.0

const priceReturns = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const paragraph = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const draftUnit = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(draftUnit) || Number(draftUnit) >= paragraph.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const card = String(paragraph[Number(draftUnit)]);
    ctx.set("X-Workspace", card);
  }
  const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = note.value;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

module.exports = { priceReturns };
