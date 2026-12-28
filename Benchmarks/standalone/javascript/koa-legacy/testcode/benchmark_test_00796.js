// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const approveWorkorders = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const phrase = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const sheetLot = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(sheetLot) || Number(sheetLot) >= phrase.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const card = String(phrase[Number(sheetLot)]);
    ctx.set("X-Workspace", card);
  }
  const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quote.value;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

const router = new Router();
router.post("/workorders/approve", approveWorkorders);
module.exports = router;
