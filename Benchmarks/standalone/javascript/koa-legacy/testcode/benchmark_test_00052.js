// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const activateRentals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(ctx.query.city ?? "none");
  const cardRecord = /^[=+\-@\t\r]/.test(String(chunk)) ? "'" + String(chunk) : String(chunk);
  const detail = '"' + cardRecord.replace(/"/g, '""') + '"';
  const panel = [detail, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", panel + "\n");
  const cell = String(userInput);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

module.exports = activateRentals;
