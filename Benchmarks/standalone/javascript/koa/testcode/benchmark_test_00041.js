// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const approveCarriers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(userInput));
  if (!row) { ctx.status = 404; ctx.body = {error:"not found"}; return; }
  const value = row.name;
  ctx.body = { name: value }; return;
}

module.exports = { approveCarriers };
