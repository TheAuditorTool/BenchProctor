// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00187 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(processed);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00187 };
