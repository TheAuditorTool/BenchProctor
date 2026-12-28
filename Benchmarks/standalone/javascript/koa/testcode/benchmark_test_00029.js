// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const reserveMenus = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(ctx.query.archived ?? "false");
  const draftField = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", draftField);
  const segmentStrip = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(segmentStrip) + "\n");
  ctx.body = { ack: true };
}

module.exports = reserveMenus;
