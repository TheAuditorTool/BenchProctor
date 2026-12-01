// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00226 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: false, dtdload: false, nonet: true });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00226 };
