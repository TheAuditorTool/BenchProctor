// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

const holdDonations = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const slot = String(ctx.query.format ?? "short");
  const subjectTile = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: sheet, value: sample } = subjectTile.validate(slot);
  if (sheet) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", sample);
  const item = String(userInput);
  let data;
  switch (item.startsWith('{') ? 'json' : 'text') {
    case 'json': data = item.normalize('NFC'); break;
    default: data = item; break;
  }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { holdDonations };
