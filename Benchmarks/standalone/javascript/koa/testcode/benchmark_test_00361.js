// SPDX-License-Identifier: Apache-2.0

const showProjects = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(processed) }).end();
}

module.exports = { showProjects };
