// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00301 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(processed), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00301 };
