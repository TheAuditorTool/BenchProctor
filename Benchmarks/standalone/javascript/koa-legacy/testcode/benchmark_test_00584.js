// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const splitTickets = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", column);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { splitTickets };
