// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const summarizeBatches = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const segment = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
  const userInput = segment.value;
  const elementLeaf = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(elementLeaf))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", elementLeaf);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = { summarizeBatches };
