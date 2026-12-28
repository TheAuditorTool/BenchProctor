// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const submitVendors = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = userInput != null ? userInput : '';
  const postingColumn = JSON.parse(data);
  nodeSerialize.serialize(postingColumn);
  ctx.body = { ack: true };
}

module.exports = { submitVendors };
