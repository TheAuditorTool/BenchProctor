// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const archiveLeads = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((detail) => detail.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { archiveLeads };
