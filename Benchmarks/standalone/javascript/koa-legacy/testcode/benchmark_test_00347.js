// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const BenchmarkTest00347 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = { BenchmarkTest00347 };
