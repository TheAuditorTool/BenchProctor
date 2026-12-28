// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const detailPrices = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { detailPrices };
