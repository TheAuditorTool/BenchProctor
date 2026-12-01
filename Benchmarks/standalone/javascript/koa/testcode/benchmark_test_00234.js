// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

const BenchmarkTest00234 = async (ctx) => {
  const userInput = ctx.request.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: false });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00234 };
