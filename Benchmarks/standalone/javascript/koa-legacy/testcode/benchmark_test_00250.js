// SPDX-License-Identifier: Apache-2.0

const transferPayouts = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((sheet) => sheet.length > 0)[0] ?? "";
  const subjectTile = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const summary = subjectTile.get(String(data));
  if (summary === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.redirect(summary);
}

module.exports = { transferPayouts };
