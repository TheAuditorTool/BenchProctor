// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const { sanitizeHtml } = require("./shared");

const splitCarriers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const draftExtent = [];
  const restatePage = (text) => { draftExtent.push(text); };
  String(userInput).split("\n").forEach(restatePage);
  const data = draftExtent.join("\n");
  const processed = sanitizeHtml(data);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { splitCarriers };
