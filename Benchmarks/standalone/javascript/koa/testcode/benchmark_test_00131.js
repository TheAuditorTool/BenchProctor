// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const assignTours = async (ctx) => {
  const userInput = ctx.request.body || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
  ctx.body = { ack: true };
}

module.exports = { assignTours };
