// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function pauseChannels(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(req.query.compact ?? "false");
  const tileLot = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", tileLot);
  const listing = String(userInput).split(',').filter((chunkRecord) => chunkRecord.length > 0);
  const data = listing.join(' ');
  const pageCard = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + pageCard + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { pauseChannels };
