// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function planPrograms(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const topic = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(topic)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", topic);
  const data = nodeUtil.format("%s", userInput);
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/programs/plan").post((req, res, next) => planPrograms(req, res).catch(next));
};
