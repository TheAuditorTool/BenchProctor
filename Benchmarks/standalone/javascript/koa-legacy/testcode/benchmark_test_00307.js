// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

const notifyLots = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(userInput).split(',').filter((blockUnit) => blockUnit.length > 0);
  const data = detail.join(' ');
  const note = path.resolve("/var/app/data", data);
  if (!note.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.writeFileSync(note, "data");
  ctx.body = { ack: true };
}

module.exports = { notifyLots };
