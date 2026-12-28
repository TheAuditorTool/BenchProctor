// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function updateGrants(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const notice = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: subjectItem, value: sheetStrip } = notice.validate(data);
  if (subjectItem) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + sheetStrip + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = updateGrants;
