// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const submitExpenses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(ctx.query.device ?? "unknown");
  const phrasePart = String(excerpt).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + phrasePart);
  const data = `${userInput}`;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { submitExpenses };
