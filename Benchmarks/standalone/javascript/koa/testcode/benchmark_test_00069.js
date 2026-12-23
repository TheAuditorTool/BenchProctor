// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const notifyEvents = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.city ?? "none");
  const captionField = /^[=+\-@\t\r]/.test(String(caption)) ? "'" + String(caption) : String(caption);
  const paragraph = '"' + captionField.replace(/"/g, '""') + '"';
  const title = [paragraph, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", title + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { notifyEvents };
