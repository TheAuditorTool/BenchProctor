// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function planOrders(req, res) {
  const userInput = req.headers.accept || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + userInput + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/orders/plan").post((req, res, next) => planOrders(req, res).catch(next));
};
