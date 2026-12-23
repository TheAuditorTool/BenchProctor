// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const batchFleets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(userInput).split(',').filter((elementPanel) => elementPanel.length > 0);
  const data = posting.join(' ');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { batchFleets };
