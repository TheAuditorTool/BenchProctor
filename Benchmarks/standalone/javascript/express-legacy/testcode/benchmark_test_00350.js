// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function tallyWorkorders(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const note = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", note);
  const data = nodeUtil.format("%s", userInput);
  const slotSheet = parseFloat(String(data));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + slotSheet + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/workorders/tally").post((req, res, next) => tallyWorkorders(req, res).catch(next));
};
