// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function listPrescriptions(req, res) {
  const userInput = req.params.id || "";
  const entry = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = entry.value;
  const detailPart = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + detailPart + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/prescriptions/list/:id").post((req, res, next) => listPrescriptions(req, res).catch(next));
};
