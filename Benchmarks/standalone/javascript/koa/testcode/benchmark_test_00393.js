// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const estimatePackages = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = estimatePackages;
