// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const priceProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  function reworkStrip(entry) { return String(entry).normalize("NFC"); }
  const data = reworkStrip(userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { priceProjects };
