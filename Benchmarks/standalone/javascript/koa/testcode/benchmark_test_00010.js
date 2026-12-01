// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00010 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { BenchmarkTest00010 };
