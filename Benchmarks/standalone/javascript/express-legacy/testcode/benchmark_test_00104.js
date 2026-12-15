// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function mergeDeposits(req, res) {
  const userInput = req.body || "";
  const [data] = String(userInput).split(',');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deposits/merge").post((req, res, next) => mergeDeposits(req, res).catch(next));
};
