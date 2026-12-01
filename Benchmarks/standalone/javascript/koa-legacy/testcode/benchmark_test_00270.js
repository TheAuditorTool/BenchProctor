// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00270 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00270 };
