// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00079 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = userInput != null ? userInput : '';
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00079 };
