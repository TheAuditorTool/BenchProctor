// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00001 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { BenchmarkTest00001 };
