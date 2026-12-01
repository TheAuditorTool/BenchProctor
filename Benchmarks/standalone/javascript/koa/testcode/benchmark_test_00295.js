// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00295 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00295 };
