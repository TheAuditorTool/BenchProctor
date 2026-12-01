// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

const BenchmarkTest00317 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  await libxmljs.parseXmlAsync(String(userInput), { replaceEntities: false });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00317 };
