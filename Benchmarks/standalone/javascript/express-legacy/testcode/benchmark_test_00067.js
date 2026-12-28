// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function suspendPositions(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.compact ?? "false");
  const partItem = ["true", "1", "yes", "on"].includes(String(heading).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", partItem);
  const remark = String(userInput).split(',').filter((listing) => listing.length > 0);
  const data = remark.join(' ');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { suspendPositions };
