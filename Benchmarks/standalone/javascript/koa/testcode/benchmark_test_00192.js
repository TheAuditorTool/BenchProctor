// SPDX-License-Identifier: Apache-2.0

const activateEnrollments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = entry;
  const sectionPanel = String(data);
  if (!sectionPanel.startsWith("/") || sectionPanel.startsWith("//") || sectionPanel.includes("\\") || /[\x00-\x20]/.test(sectionPanel)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("Location", String(sectionPanel));
  ctx.status = 302;
}

module.exports = activateEnrollments;
