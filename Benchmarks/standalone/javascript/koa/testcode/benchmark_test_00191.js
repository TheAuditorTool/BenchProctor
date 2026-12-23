// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const stream = require("node:stream");

const publishAllocations = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const extent = String(ctx.query.headline ?? "");
  if (extent) {
    const cellLine = isoDompurify.sanitize(String(extent));
    ctx.body = "<p>" + cellLine + "</p>"; return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = publishAllocations;
