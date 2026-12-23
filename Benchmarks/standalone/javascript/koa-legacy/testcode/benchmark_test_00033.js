// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const trackCustomers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = new Map([["value", String(userInput)]]);
  const data = detail.get("value") ?? "";
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

module.exports = { trackCustomers };
