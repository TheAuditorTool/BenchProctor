// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const BenchmarkTest00345 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = { BenchmarkTest00345 };
