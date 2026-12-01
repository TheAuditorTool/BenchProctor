// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00192 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00192 };
