// SPDX-License-Identifier: Apache-2.0

const planLeads = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const knex = require("knex");
  const slot = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const captionExtent = (await slot.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (!captionExtent) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const part = captionExtent.name;
  ctx.body = { name: part }; return;
}

module.exports = planLeads;
