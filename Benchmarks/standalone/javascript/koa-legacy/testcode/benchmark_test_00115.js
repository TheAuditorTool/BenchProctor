// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const transferInstallments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(userInput).split(',').filter((textExtent) => textExtent.length > 0);
  const data = column.join(' ');
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = transferInstallments;
