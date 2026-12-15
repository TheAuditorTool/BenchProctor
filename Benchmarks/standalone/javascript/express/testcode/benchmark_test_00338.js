// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

async function createMemberships(req, res) {
  const userInput = req.body || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + parsedNum + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { createMemberships };
