// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00324 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  JSON.parse(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00324 };
