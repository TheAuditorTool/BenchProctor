// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const BenchmarkTest00025 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { BenchmarkTest00025 };
