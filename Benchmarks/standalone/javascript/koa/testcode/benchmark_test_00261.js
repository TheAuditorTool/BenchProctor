// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00261 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(processed), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00261 };
