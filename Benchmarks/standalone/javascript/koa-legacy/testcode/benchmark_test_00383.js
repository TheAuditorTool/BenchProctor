// SPDX-License-Identifier: Apache-2.0

const splitLeads = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const element = [];
  const reworkStack = (summaryField) => { element.push(summaryField); };
  String(userInput).split("\n").forEach(reworkStack);
  const data = element.join("\n");
  const fieldSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(fieldSlip));
  ctx.body = { ack: true };
}

module.exports = splitLeads;
