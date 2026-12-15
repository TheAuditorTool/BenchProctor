// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function submitBenefits(req, res) {
  const userInput = req.query.id || "";
  const [data] = String(userInput).split(',');
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/benefits/submit").post((req, res, next) => submitBenefits(req, res).catch(next));
};
