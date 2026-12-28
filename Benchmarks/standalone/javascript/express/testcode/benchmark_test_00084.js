// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function unlockRefunds(req, res) {
  const userInput = req.query.id || "";
  const arrangeColumn = (element) => String(element).trim();
  const data = arrangeColumn(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { unlockRefunds };
