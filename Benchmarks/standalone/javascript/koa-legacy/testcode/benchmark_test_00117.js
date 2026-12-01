// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00117 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = String(userInput).slice(0, 200);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(processed), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00117 };
