// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const summarizeTransfers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { summarizeTransfers };
