// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00155 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00155 };
