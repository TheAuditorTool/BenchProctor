// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const reopenDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.city ?? "none");
  const excerptTile = /^[=+\-@\t\r]/.test(String(caption)) ? "'" + String(caption) : String(caption);
  const paragraph = '"' + excerptTile.replace(/"/g, '""') + '"';
  const clause = [paragraph, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", clause + "\n");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { reopenDispatches };
