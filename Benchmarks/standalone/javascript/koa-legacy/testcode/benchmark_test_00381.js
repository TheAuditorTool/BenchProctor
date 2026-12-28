// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const detailRatings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(ctx.query.template ?? "readme.md");
  const subjectColumn = "/var/app/data/" + path.basename(sample);
  ctx.set("X-Template", fs.existsSync(subjectColumn) ? "custom" : "standard");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (driverIssue) { data = userInput; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { detailRatings };
