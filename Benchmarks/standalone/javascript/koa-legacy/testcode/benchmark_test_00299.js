// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00299 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { BenchmarkTest00299 };
