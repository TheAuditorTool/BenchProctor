// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const assignCourses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const chunk = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(chunk) + "\n");
  ctx.body = { ack: true };
}

module.exports = assignCourses;
