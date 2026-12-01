// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00109 = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = Buffer.from(userInput, "utf-8").toString();
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00109 };
