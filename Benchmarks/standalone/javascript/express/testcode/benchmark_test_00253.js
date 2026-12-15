// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function rateSurveys(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { rateSurveys };
