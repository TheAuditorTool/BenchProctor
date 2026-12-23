// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const summarizeWarranties = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(ctx.query.archived ?? "false");
  const rowPanel = ["true", "1", "yes", "on"].includes(String(snapshot).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", rowPanel);
  const data = String(userInput).split(",").map((portion) => portion.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { summarizeWarranties };
