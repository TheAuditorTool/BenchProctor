// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00268 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00268 };
