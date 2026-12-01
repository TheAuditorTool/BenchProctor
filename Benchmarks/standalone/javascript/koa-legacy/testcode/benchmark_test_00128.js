// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00128 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { BenchmarkTest00128 };
