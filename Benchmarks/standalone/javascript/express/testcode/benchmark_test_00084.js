// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function splitPlans(req, res) {
  const userInput = req.headers.accept || "";
  const checkedPath = "/var/app/data/" + path.basename(userInput);
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

module.exports = { splitPlans };
