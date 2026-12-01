// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const BenchmarkTest00120 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

module.exports = { BenchmarkTest00120 };
