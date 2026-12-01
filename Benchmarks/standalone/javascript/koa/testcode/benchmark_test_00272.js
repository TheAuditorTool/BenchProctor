// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00272 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00272 };
