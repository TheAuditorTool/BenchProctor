// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const updateCourses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(ctx.query.device ?? "unknown");
  const sentenceTile = String(element).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + sentenceTile);
  const data = `${userInput}`;
  const title = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(title) + "\n");
  ctx.body = { ack: true };
}

module.exports = { updateCourses };
