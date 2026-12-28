// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const zod = require("zod");

const splitGuests = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = [];
  const assembleTile = (titleBatch) => { sample.push(titleBatch); };
  String(userInput).split("\n").forEach(assembleTile);
  const data = sample.join("\n");
  const fieldTile = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + fieldTile + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { splitGuests };
