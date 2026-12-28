// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const transferDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const stripLine = [];
  for (const detail of String(userInput).split(',')) { if (detail !== '') { stripLine.push(detail); } }
  const data = stripLine.join(',');
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { transferDispatches };
