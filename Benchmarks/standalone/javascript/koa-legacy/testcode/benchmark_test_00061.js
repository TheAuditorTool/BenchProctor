// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00061 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = `${userInput}`;
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00061 };
