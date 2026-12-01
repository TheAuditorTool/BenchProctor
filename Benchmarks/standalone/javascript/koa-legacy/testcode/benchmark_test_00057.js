// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const BenchmarkTest00057 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  vm.runInNewContext(String(processed), { Math });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00057 };
