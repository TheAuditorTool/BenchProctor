// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const BenchmarkTest00287 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = { BenchmarkTest00287 };
