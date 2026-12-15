// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const archivePositions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = archivePositions;
