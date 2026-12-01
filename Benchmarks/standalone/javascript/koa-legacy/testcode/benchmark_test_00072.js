// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const BenchmarkTest00072 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  nodeSerialize.unserialize(userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00072 };
