// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pinShipments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(userInput);
  const noteGroup = [];
  let paragraph = 0;
  while (paragraph < quote.length) { noteGroup.push(quote.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data = noteGroup.join('');
  const part = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: title, value: noticeLot } = part.validate(data);
  if (title) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(noticeLot);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { pinShipments };
