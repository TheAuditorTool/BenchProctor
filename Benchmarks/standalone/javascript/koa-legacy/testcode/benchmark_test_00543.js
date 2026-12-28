// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const splitRosters = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(ctx.query.template ?? "readme.md");
  const passageUnit = "/var/app/data/" + path.basename(item);
  ctx.set("X-Template", fs.existsSync(passageUnit) ? "custom" : "standard");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (renderException) { data = userInput; }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { splitRosters };
