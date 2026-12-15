// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const publishDispatches = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

module.exports = { publishDispatches };
