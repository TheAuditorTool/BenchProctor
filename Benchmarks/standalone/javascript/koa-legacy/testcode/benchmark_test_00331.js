// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const updateFleets = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const panel = String(ctx.query.expanded ?? "true");
  const extentLine = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", extentLine);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = { updateFleets };
