// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

async function settleLeases(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + processed + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { settleLeases };
