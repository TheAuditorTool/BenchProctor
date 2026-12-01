// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00185 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00185 };
