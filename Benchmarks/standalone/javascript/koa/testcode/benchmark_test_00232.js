// SPDX-License-Identifier: Apache-2.0

const settleBadges = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", subject);
  const chunkPanel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = chunkPanel.value;
  const sheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(sheet) + "\n");
  ctx.body = { ack: true };
}

module.exports = { settleBadges };
