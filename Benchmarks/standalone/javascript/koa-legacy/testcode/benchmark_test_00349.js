// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00349 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = userInput != null ? userInput : '';
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00349 };
