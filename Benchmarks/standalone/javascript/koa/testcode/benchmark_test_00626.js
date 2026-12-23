// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const notifyShipments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  function recastSheet(card) { return String(card).normalize("NFC"); }
  const data = recastSheet(userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = notifyShipments;
