// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const stream = require("node:stream");

const reconcileQuotes = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const cell = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(cell);
  const userInput = cell.value;
  const elementPage = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(elementPage))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", elementPage);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { reconcileQuotes };
