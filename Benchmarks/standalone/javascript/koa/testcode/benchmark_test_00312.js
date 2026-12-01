// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const BenchmarkTest00312 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  nodeSerialize.unserialize(userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00312 };
