// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const rateKits = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(userInput);
  let data;
  switch (quote.startsWith('{') ? 'json' : 'text') {
    case 'json': data = quote.normalize('NFC'); break;
    default: data = quote; break;
  }
  const segmentBlock = new Set(["config.json", "index.html", "readme.md"]);
  if (!segmentBlock.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { rateKits };
