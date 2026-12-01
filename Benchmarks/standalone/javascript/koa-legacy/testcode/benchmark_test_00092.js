// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00092 = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: true, dtdload: true, nonet: false });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00092 };
