// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const { escapeHtml } = require("./shared");

const BenchmarkTest00255 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + escapeHtml(data) + "</section>"]);
}

module.exports = { BenchmarkTest00255 };
