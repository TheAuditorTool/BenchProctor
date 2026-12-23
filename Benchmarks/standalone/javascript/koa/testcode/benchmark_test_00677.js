// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const closeReceipts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(ctx.query.archived ?? "false");
  const memoLine = ["true", "1", "yes", "on"].includes(String(fragment).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", memoLine);
  const data = String(userInput).split(",").map((excerpt) => excerpt.trim()).join(",");
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { closeReceipts };
