// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const batchInstallments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const clause = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = clause.value;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { batchInstallments };
