// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const stream = require("node:stream");
const { renderMarkdown } = require("./shared");

const publishPrescriptions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = renderMarkdown(caption); return; }
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = renderMarkdown(data);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { publishPrescriptions };
