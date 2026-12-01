// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

const BenchmarkTest00067 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  libxmljs.parseXml(data, { noent: false, dtdload: false, nonet: true });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00067 };
