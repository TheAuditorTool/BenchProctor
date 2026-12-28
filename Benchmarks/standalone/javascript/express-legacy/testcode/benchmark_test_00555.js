// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function finalizeReturns(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerptLine = new Map([["value", String(userInput)]]);
  const data = excerptLine.get("value") ?? "";
  const pageRow = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + pageRow + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { finalizeReturns };
