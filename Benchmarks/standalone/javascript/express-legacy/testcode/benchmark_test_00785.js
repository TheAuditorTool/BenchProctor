// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function cancelParcels(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  const contentEntry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + contentEntry + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/parcels/cancel").post((req, res, next) => cancelParcels(req, res).catch(next));
};
