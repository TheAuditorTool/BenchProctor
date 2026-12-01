// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00359 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00359 };
