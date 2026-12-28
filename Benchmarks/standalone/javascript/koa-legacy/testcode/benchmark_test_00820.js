// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const notifyPartners = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const content = String(ctx.query.expanded ?? "true");
  const sentenceUnit = ["true", "1", "yes", "on"].includes(String(content).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", sentenceUnit);
  const summary = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(summary) + "\n");
  ctx.body = { ack: true };
}

module.exports = { notifyPartners };
