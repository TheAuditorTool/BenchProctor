// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00165 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = `${userInput}`;
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { BenchmarkTest00165 };
