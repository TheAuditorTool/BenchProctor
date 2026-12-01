// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00326 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  ctx.body = "<div>" + userInput + "</div>";
}

module.exports = { BenchmarkTest00326 };
