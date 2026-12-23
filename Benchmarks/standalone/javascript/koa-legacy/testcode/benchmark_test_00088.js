// SPDX-License-Identifier: Apache-2.0

const listPlans = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(ctx.query.previous ?? "/account");
  const paragraphRow = String(sheet);
  if (!paragraphRow.startsWith("/") || paragraphRow.startsWith("//") || paragraphRow.includes("\\") || /[\x00-\x20]/.test(paragraphRow)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Previous", paragraphRow);
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.append("Refresh", "0; url=" + String(userInput));
  ctx.status = 200;
}

module.exports = { listPlans };
