// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function assignTenants(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = nodeUtil.format("%s", userInput);
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tenants/assign").post((req, res, next) => assignTenants(req, res).catch(next));
};
