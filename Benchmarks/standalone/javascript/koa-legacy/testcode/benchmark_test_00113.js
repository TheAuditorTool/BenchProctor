// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

const BenchmarkTest00113 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: true });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00113 };
