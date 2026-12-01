// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00060 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  JSON.parse(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00060 };
