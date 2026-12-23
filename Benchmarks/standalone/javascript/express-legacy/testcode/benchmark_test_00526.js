// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function mergeArticles(req, res) {
  const userInput = req.params.id || "";
  const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = note.value;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/articles/merge/:id").post((req, res, next) => mergeArticles(req, res).catch(next));
};
