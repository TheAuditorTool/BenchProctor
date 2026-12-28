// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const settleAddresses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((detail) => detail.trim()).join(",");
  const fragmentBlock = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: panel, value: pieceStrip } = fragmentBlock.validate(data);
  if (panel) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(pieceStrip);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = { settleAddresses };
