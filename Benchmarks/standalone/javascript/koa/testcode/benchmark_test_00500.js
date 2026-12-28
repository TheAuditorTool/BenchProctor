// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const scheduleTeams = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const card = String(ctx.query.compact ?? "false");
  const tileColumn = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", tileColumn);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const cell = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: sentence, value: outlineUnit } = cell.validate(data);
  if (sentence) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + outlineUnit + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = scheduleTeams;
