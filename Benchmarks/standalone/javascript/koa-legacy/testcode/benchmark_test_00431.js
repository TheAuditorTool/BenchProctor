// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const confirmGuests = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { confirmGuests };
