// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reservePayments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(userInput);
  const portionEntry = [];
  let paragraph = 0;
  while (paragraph < panel.length) { portionEntry.push(panel.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data = portionEntry.join('');
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { reservePayments };
