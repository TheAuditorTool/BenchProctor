// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

async function priceCarriers(req, res) {
  const userInput = req.headers.accept || "";
  const page = String(req.query.archived ?? "false");
  const memoSheet = ["true", "1", "yes", "on"].includes(String(page).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", memoSheet);
  const data = `${userInput}`;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { priceCarriers };
