// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const stream = require("node:stream");

const notifyAgreements = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = notifyAgreements;
