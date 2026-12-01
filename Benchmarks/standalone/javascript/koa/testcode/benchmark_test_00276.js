// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00276 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(userInput), { noent: true, dtdload: true, nonet: false });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00276 };
