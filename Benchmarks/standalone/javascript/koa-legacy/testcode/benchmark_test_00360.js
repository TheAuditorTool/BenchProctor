// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00360 = async (ctx) => {
  const userInput = ctx.request.body || "";
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00360 };
