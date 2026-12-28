// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const reserveAgreements = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = userInput != null ? userInput : '';
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { reserveAgreements };
