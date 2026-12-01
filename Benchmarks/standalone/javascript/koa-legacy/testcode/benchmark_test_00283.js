// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00283 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00283 };
