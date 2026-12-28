// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function rescheduleBalances(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheetRecord = String(req.query.expanded ?? "true");
  const summaryBlock = ["true", "1", "yes", "on"].includes(String(sheetRecord).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", summaryBlock);
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = (app) => {
  app.route("/balances/reschedule").post(rescheduleBalances);
};
