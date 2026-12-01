// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00141 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: false, dtdload: false, nonet: true });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00141 };
