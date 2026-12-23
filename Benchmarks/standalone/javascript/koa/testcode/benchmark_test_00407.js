// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const restoreLeases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(caption)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", caption);
  const textTile = [];
  textTile.push(String(userInput));
  const data = textTile.join("");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const part = '"' + cell.replace(/"/g, '""') + '"';
  const row = [part, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { restoreLeases };
