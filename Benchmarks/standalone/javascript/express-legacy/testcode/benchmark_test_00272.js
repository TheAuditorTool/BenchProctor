// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reassignTenants(req, res) {
  const userInput = req.body || "";
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  res.json({ done: true });
}

module.exports = { reassignTenants };
