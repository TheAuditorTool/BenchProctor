// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pinProposals(req, res) {
  const userInput = req.headers.authorization || "";
  const fragment = new Map([["value", String(userInput)]]);
  const data = fragment.get("value") ?? "";
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { pinProposals };
