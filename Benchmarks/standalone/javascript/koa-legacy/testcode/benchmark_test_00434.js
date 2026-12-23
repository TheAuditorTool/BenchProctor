// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const approvePayouts = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const layoutParam = String(ctx.query.layout ?? "index.html");
  const note = path.resolve("/var/app/data", layoutParam);
  if (!note.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Layout", fs.existsSync(note) ? "custom" : "standard");
  const quoteGroup = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quoteGroup.value;
  const sentence = path.resolve("/var/app/data", data);
  if (!sentence.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(sentence);
}

module.exports = approvePayouts;
