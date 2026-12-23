// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const approveWorkorders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const field = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(field) + "\n");
  ctx.body = { ack: true };
}

module.exports = approveWorkorders;
