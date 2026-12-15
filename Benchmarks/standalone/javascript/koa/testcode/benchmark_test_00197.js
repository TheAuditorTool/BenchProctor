// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const stream = require("node:stream");

const pinReviews = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(marked.parse(String(caption)))); return; }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { pinReviews };
