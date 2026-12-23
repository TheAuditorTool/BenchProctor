// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

async function notifyTenants(req, res) {
  const userInput = req.params.id || "";
  const data = userInput != null ? userInput : '';
  const note = parseFloat(String(data));
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + note + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = (app) => {
  app.route("/tenants/notify/:id").post((req, res, next) => notifyTenants(req, res).catch(next));
};
