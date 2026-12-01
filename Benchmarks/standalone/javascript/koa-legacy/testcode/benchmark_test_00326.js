// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00326 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { BenchmarkTest00326 };
