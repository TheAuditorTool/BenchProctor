// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00069 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const { parseXmlString } = require("libxmljs2");
  parseXmlString(String(data), { noent: false, dtdload: false, nonet: true });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00069 };
