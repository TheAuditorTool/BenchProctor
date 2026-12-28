// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

const publishSurveys = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const draftBatch = fs.openSync("/dev/urandom", "r");
  const sectionRow = Buffer.alloc(16);
  fs.readSync(draftBatch, sectionRow, 0, 16, null);
  fs.closeSync(draftBatch);
  const token = sectionRow.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = publishSurveys;
