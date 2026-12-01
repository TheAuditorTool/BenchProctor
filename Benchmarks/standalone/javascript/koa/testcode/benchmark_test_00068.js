// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00068 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { BenchmarkTest00068 };
