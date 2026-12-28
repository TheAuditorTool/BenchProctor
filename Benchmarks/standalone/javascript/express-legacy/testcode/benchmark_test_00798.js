// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const joi = require("joi");

async function schedulePurchases(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const columnField = [];
  const gatherExtent = (blockPart) => { columnField.push(blockPart); };
  String(userInput).split("\n").forEach(gatherExtent);
  const data = columnField.join("\n");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { schedulePurchases };
