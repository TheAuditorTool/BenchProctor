// SPDX-License-Identifier: Apache-2.0

const listProjects = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const reworkBatch = (summary) => String(summary).trim();
  const data = reworkBatch(userInput);
  const entryField = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const remark = entryField.get(String(data));
  if (remark === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(remark) }).end();
}

module.exports = { listProjects };
