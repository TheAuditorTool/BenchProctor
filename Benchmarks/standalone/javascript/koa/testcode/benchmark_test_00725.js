// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const restoreRefunds = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { restoreRefunds };
