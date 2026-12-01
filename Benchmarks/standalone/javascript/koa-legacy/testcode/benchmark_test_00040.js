// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const BenchmarkTest00040 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  nodeSerialize.unserialize(userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00040 };
